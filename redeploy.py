import urllib.request
import urllib.parse
import json
import sys
import ssl

# Configuration
PORTAINER_URL = "https://portainer.automacaocomia.com"
PORTAINER_USER = "admin"
PORTAINER_PASS = "VyPErvnmyqds&6RC"
ENDPOINT_ID = 1
STACK_NAME = "ccyad"

def make_request(url, method="GET", data=None, headers=None):
    if headers is None:
        headers = {}
    
    if data:
        data = json.dumps(data).encode('utf-8')
        headers['Content-Type'] = 'application/json'
    
    # Create unverified context to avoid SSL errors if certificates are self-signed or have issues
    ctx = ssl.create_default_context()
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE
    
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    
    try:
        with urllib.request.urlopen(req, context=ctx) as response:
            if response.status >= 200 and response.status < 300:
                response_data = response.read()
                if response_data:
                    return json.loads(response_data)
                return {}
            else:
                print(f"Error {response.status}: {response.read().decode()}")
                sys.exit(1)
    except urllib.error.HTTPError as e:
        print(f"HTTP Error {e.code}: {e.read().decode()}")
        sys.exit(1)
    except Exception as e:
        print(f"Error: {str(e)}")
        sys.exit(1)

def main():
    print(f"Authenticating to {PORTAINER_URL}...")
    auth_data = {
        "username": PORTAINER_USER,
        "password": PORTAINER_PASS
    }
    
    auth_resp = make_request(f"{PORTAINER_URL}/api/auth", method="POST", data=auth_data)
    jwt = auth_resp['jwt']
    headers = {"Authorization": f"Bearer {jwt}"}
    
    print("Finding stack...")
    stacks = make_request(f"{PORTAINER_URL}/api/stacks", headers=headers)
    stack = next((s for s in stacks if s['Name'] == STACK_NAME), None)
    
    if not stack:
        print(f"Stack '{STACK_NAME}' not found.")
        sys.exit(1)
        
    stack_id = stack['Id']
    print(f"Found stack ID: {stack_id}")
    
    # Get full stack details
    print("Fetching stack details...")
    stack_details = make_request(f"{PORTAINER_URL}/api/stacks/{stack_id}", headers=headers)
    
    # Try to find StackFileContent
    stack_file_content = stack_details.get('StackFileContent')
    
    if not stack_file_content:
        # Try to get it from the file endpoint
        print("StackFileContent not in details, checking file endpoint...")
        try:
            file_resp = make_request(f"{PORTAINER_URL}/api/stacks/{stack_id}/file", headers=headers)
            stack_file_content = file_resp.get('StackFileContent')
        except Exception:
            pass
            
    if not stack_file_content:
        print("Could not retrieve StackFileContent. Aborting.")
        sys.exit(1)

    print("Triggering redeploy (Update Stack)...")
    
    payload = {
        "stackFileContent": stack_file_content,
        "env": stack_details.get('Env', []),
        "prune": False,
        "pullImage": True
    }
    
    make_request(
        f"{PORTAINER_URL}/api/stacks/{stack_id}?endpointId={ENDPOINT_ID}",
        method="PUT",
        headers=headers,
        data=payload
    )
    
    print("Success! Stack updated and image pulled.")

if __name__ == "__main__":
    main()
