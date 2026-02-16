#!/bin/bash

# ==============================================================================
# Script de Deploy Automatizado para ccyad (Private Registry Support)
# ==============================================================================
#
# Processo completo:
# 1. Configuração de variáveis de ambiente.
# 2. Login no Registry (se credenciais existirem).
# 3. Build da imagem Docker com tag do registry.
# 4. Pushes para o Registry (versão específica e 'latest').
# 5. Atualização automática da Stack no Portainer via API.
#
# ==============================================================================

set -e  # Interrompe o script ao menor sinal de erro

# --- CONFIGURAÇÕES ---
# Carrega variáveis do arquivo .env se existir
if [ -f .env ]; then
    export $(grep -v '^#' .env | xargs)
fi

export TAG="${1:-latest}"                # Argumento opcional para a tag. Padrão: 'latest'.
export REGISTRY="${REGISTRY:-registry.automacaocomia.com}"

# Verifica variáveis obrigatórias do Projeto
if [ -z "$IMAGE_NAME" ] || [ -z "$STACK_NAME" ]; then
    echo "Erro: Configurações do projeto (IMAGE_NAME, STACK_NAME) não encontradas."
    echo "Defina-as no arquivo .env"
    exit 1
fi

# Verifica variáveis obrigatórias do Portainer
if [ -z "$PORTAINER_URL" ] || [ -z "$PORTAINER_USER" ] || [ -z "$PORTAINER_PASS" ]; then
    echo "Erro: Credenciais do Portainer não encontradas."
    echo "Certifique-se de que o arquivo .env existe e contém PORTAINER_URL, PORTAINER_USER e PORTAINER_PASS."
    exit 1
fi

export ENDPOINT_ID="${ENDPOINT_ID:-1}"

# Cores para logs
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # Reset

# Início
echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}  Iniciando Deploy: $IMAGE_NAME:$TAG${NC}"
echo -e "${BLUE}========================================${NC}"

# 0. LOGIN
if [ ! -z "$REGISTRY_USER" ] && [ ! -z "$REGISTRY_PASS" ]; then
    echo -e "\n${GREEN}[0/3] Autenticando no registry $REGISTRY...${NC}"
    echo "$REGISTRY_PASS" | docker login "$REGISTRY" -u "$REGISTRY_USER" --password-stdin
fi

# 1. BUILD
echo -e "\n${GREEN}[1/3] Construindo imagem Docker...${NC}"
FULL_IMAGE_NAME="$REGISTRY/$IMAGE_NAME"
export FULL_IMAGE_NAME

docker build -t "$FULL_IMAGE_NAME:$TAG" .

if [ "$TAG" != "latest" ]; then
    echo "Gerando tag 'latest'..."
    docker tag "$FULL_IMAGE_NAME:$TAG" "$FULL_IMAGE_NAME:latest"
fi

# 2. PUSH
echo -e "\n${GREEN}[2/3] Enviando para Registry ($REGISTRY)...${NC}"
docker push "$FULL_IMAGE_NAME:$TAG"

if [ "$TAG" != "latest" ]; then
    echo "Enviando 'latest'..."
    docker push "$FULL_IMAGE_NAME:latest"
fi

# 3. PORTAINER UPDATE
echo -e "\n${GREEN}[3/3] Atualizando Stack no Portainer...${NC}"

# Script Python para automação da API do Portainer
python3 - <<EOF
import os
import sys
import json
import urllib.request
import urllib.parse
import ssl

# --- Variáveis de Ambiente ---
PORTAINER_URL = os.environ.get('PORTAINER_URL')
PORTAINER_USER = os.environ.get('PORTAINER_USER')
PORTAINER_PASS = os.environ.get('PORTAINER_PASS')
ENDPOINT_ID = os.environ.get('ENDPOINT_ID')
STACK_NAME = os.environ.get('STACK_NAME')
FULL_IMAGE_NAME = os.environ.get('FULL_IMAGE_NAME')

def make_request(url, method="GET", data=None, headers=None):
    if headers is None: headers = {}

    if data:
        data = json.dumps(data).encode('utf-8')
        headers['Content-Type'] = 'application/json'

    # Contexto SSL para ignorar erros de certificado se necessário
    ctx = ssl.create_default_context()
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE

    req = urllib.request.Request(url, data=data, headers=headers, method=method)

    try:
        with urllib.request.urlopen(req, context=ctx) as response:
            if 200 <= response.status < 300:
                resp_data = response.read()
                return json.loads(resp_data) if resp_data else {}
            else:
                print(f"Erro HTTP: {response.status}")
                sys.exit(1)
    except Exception as e:
        print(f"Exceção: {e}")
        sys.exit(1)

def main():
    print(f" -> Conectando a {PORTAINER_URL}...")

    # 1. Login
    auth_data = {"username": PORTAINER_USER, "password": PORTAINER_PASS}
    auth_resp = make_request(f"{PORTAINER_URL}/api/auth", method="POST", data=auth_data)
    jwt = auth_resp.get('jwt')

    if not jwt:
        print("Erro: Falha na autenticação.")
        sys.exit(1)

    headers = {"Authorization": f"Bearer {jwt}"}

    # 2. Localizar Stack
    print(f" -> Localizando stack '{STACK_NAME}'...")
    stacks = make_request(f"{PORTAINER_URL}/api/stacks", headers=headers)
    stack = next((s for s in stacks if s['Name'] == STACK_NAME), None)

    if not stack:
        print(f"Erro: Stack não encontrada.")
        sys.exit(1)

    stack_id = stack['Id']

    # 3. Detalhes da Stack
    print(" -> Recuperando configurações...")
    stack_details = make_request(f"{PORTAINER_URL}/api/stacks/{stack_id}", headers=headers)
    stack_file_content = stack_details.get('StackFileContent')

    if not stack_file_content:
        try:
            file_resp = make_request(f"{PORTAINER_URL}/api/stacks/{stack_id}/file", headers=headers)
            stack_file_content = file_resp.get('StackFileContent')
        except:
            pass

    if not stack_file_content:
        print("Erro: Conteúdo do arquivo da stack não disponível.")
        sys.exit(1)

    # 4. Atualizar variaveis de ambiente (IMAGE_NAME)
    stack_envs = stack_details.get('Env', [])
    if FULL_IMAGE_NAME:
        print(f" -> Atualizando IMAGE_NAME para: {FULL_IMAGE_NAME}")
        found = False
        for var in stack_envs:
            if var['name'] == 'IMAGE_NAME':
                var['value'] = FULL_IMAGE_NAME
                found = True
                break
        if not found:
            stack_envs.append({'name': 'IMAGE_NAME', 'value': FULL_IMAGE_NAME})

    # 5. Redeploy
    print(" -> Atualizando a stack...")
    payload = {
        "stackFileContent": stack_file_content,
        "env": stack_envs,
        "prune": False,
        "pullImage": True
    }

    make_request(
        f"{PORTAINER_URL}/api/stacks/{stack_id}?endpointId={ENDPOINT_ID}",
        method="PUT",
        headers=headers,
        data=payload
    )

    print(" -> Comando enviado com sucesso.")

if __name__ == "__main__":
    main()
EOF

if [ $? -eq 0 ]; then
    echo -e "\n${GREEN}========================================${NC}"
    echo -e "${GREEN}  ✓ SUCCESSO!${NC}"
    echo -e "${GREEN}========================================${NC}"
    echo -e "Imagem: $FULL_IMAGE_NAME:$TAG"
    echo -e "Verifique: $PORTAINER_URL"
else
    echo -e "\n${RED}========================================${NC}"
    echo -e "${RED}  X ERRO NA ATUALIZAÇÃO${NC}"
    echo -e "${RED}========================================${NC}"
    exit 1
fi
