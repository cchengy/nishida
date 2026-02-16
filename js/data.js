const familyData = {
  id: "juichi",
  name: "Juichi Nishida",
  birth: "27/12/1886",
  death: "20/11/1956",
  spouse: "Koyo Nishikawa",
  spouseBirth: "25/11/1886",
  spouseDeath: "08/04/1958",
  generation: 1,
  label: "Patriarca",
  children: [
    {
      id: "tomio",
      name: "Tomio Nishida",
      birth: "25/11/1907",
      death: "01/08/1993",
      spouse: "Matsuno Murakami",
      spouseBirth: "14/02/1913",
      spouseDeath: "02/09/1945",
      order: 1,
      generation: 2,
      children: [
        {
          id: "yosuke",
          name: "Yosuke Nishida",
          spouse: "Kazuko",
          order: 1,
          generation: 3,
          children: [
            { id: "norio", name: "Norio Nishida", spouse: "Margarete", generation: 4, children: [
              { id: "mei", name: "Mei Nishida", generation: 5, children: [] }
            ]},
            { id: "koji", name: "Koji Nishida", spouse: "Adrian", generation: 4, children: [
              { id: "sayuri", name: "Sayuri Nishida", generation: 5, children: [] }
            ]}
          ]
        },
        {
          id: "mariko",
          name: "Mariko Nishida Jonen",
          spouse: "Shingyo Jonen",
          order: 2,
          generation: 3,
          children: [
            { id: "tissa", name: "Tissa Jonen Hiraga", spouse: "Edson Hiraga", generation: 4, children: [
              { id: "thaila", name: "Thaila Maki Hiraga", birth: "09/06/1987", generation: 5, children: [] },
              { id: "tissiane", name: "Tissiane Tamie Hiraga", birth: "06/02/1992", generation: 5, children: [] },
              { id: "thais", name: "Thais Kazuyo Hiraga", birth: "10/02/1995", generation: 5, children: [] }
            ]},
            { id: "ely", name: "Ely Jonen", birth: "04/03/1964", spouse: "Zeca V. da Cunha", generation: 4, children: [
              { id: "joao", name: "Jo\u00e3o", generation: 5, children: [] },
              { id: "rita", name: "Rita", generation: 5, children: [] }
            ]},
            { id: "mie-mariko", name: "Mie Jonen", generation: 4, children: [] },
            { id: "shintaro", name: "Shintaro Jonen", spouse: "Mayumi", generation: 4, children: [] },
            { id: "kenjiro", name: "Kenjiro Jonen", birth: "25/05/1971", spouse: "Claudia", generation: 4, children: [
              { id: "rafael-kenjiro", name: "Rafael Jonen", generation: 5, children: [] },
              { id: "alice-kenjiro", name: "Alice Jonen", generation: 5, children: [] },
              { id: "nina", name: "Nina Jonen", generation: 5, children: [] }
            ]}
          ]
        },
        {
          id: "sumiko-tomio",
          name: "Sumiko Nishida Aso",
          spouse: "Teizo Aso",
          order: 3,
          generation: 3,
          children: [
            { id: "mamoru", name: "Mamoru Aso", generation: 4, children: [] },
            { id: "midori", name: "Midori Aso", generation: 4, children: [] },
            { id: "yumi", name: "Yumi Aso Kii", spouse: "Dalton Kii", generation: 4, children: [
              { id: "luca", name: "Luca Kii", generation: 5, children: [] },
              { id: "bruno-yumi", name: "Bruno Kii", generation: 5, children: [] }
            ]}
          ]
        }
      ]
    },
    {
      id: "ayako",
      name: "Ayako Nishida Kanemoto",
      birth: "21/07/1910",
      death: "28/08/2003",
      spouse: "Ko Kanemoto",
      spouseBirth: "13/11/1899",
      spouseDeath: "16/01/1996",
      order: 2,
      generation: 2,
      children: []
    },
    {
      id: "benzo",
      name: "Benzo Nishida",
      birth: "20/11/1912",
      death: "06/09/1991",
      spouse: "Sekiko Fujii",
      spouseBirth: "12/01/1918",
      spouseDeath: "04/07/1984",
      order: 3,
      generation: 2,
      children: [
        { id: "emilia", name: "Emilia Nishida", birth: "08/03/1943", death: "14/10/1943", order: 1, generation: 3, children: [] },
        {
          id: "mario",
          name: "Mario Nishida",
          birth: "29/10/1944",
          nickname: "Shigueo",
          spouse: "Haruko Sato",
          spouseBirth: "21/07/1945",
          order: 2,
          generation: 3,
          children: [
            { id: "mario-augusto", name: "Mario Augusto Nishida", nickname: "Hiroshi", birth: "18/07/1973", spouse: "Lucia Yokomizo", generation: 4, children: [
              { id: "yurian", name: "Yurian Anami", spouse: "Patricia", generation: 5, children: [
                { id: "maya", name: "Maya Anami", birth: "21/07/2023", generation: 6, children: [] }
              ] }
            ]},
            { id: "fabia", name: "Fabia Lika Nishida", birth: "11/12/1975", spouse: "Chen Cheng Yuan", spouseBirth: "16/02/1973", generation: 4, children: [
              { id: "alex", name: "Alex Nishida Chen", birth: "27/08/2013", generation: 5, children: [] }
            ]},
            { id: "paula", name: "Paula Lie Nishida", birth: "29/03/1982", spouse: "Paulo Roberto Kun", spouseBirth: "17/06/1983", generation: 4, children: [
              { id: "pedro", name: "Pedro Yusuke Nishida Kun", birth: "24/05/2017", generation: 5, children: [] }
            ]},
            { id: "edson-mario", name: "Edson Mikio Nishida", birth: "22/08/1983", spouse: "Daniela Flavia Martins Fonseca", spouseBirth: "23/01/1986", generation: 4, children: [
              { id: "iara", name: "Iara Fonseca Nishida", birth: "27/06/2015", generation: 5, children: [] },
              { id: "raul", name: "Raul Fonseca Nishida", birth: "01/05/2018", generation: 5, children: [] }
            ]}
          ]
        },
        { id: "paulo-benzo", name: "Paulo Nishida", nickname: "Kenji", birth: "28/07/1945", death: "14/08/2004", order: 3, generation: 3, children: [] },
        {
          id: "luiz",
          name: "Luiz Nishida",
          nickname: "Hideo",
          birth: "29/11/1949",
          spouse: "Luiza Emiko Takayama",
          spouseBirth: "12/02/1953",
          order: 4,
          generation: 3,
          children: [
            { id: "nilson", name: "Nilson Hideki Nishida", birth: "18/03/1981", generation: 4, children: [] },
            { id: "alison", name: "Alison Seiji Nishida", birth: "23/06/1982", death: "15/12/2001", generation: 4, children: [] },
            { id: "milton", name: "Milton Yukio Nishida", birth: "18/09/1983", spouse: "Sheila", generation: 4, children: [
              { id: "glen", name: "Glen Nishida", generation: 5, children: [] },
              { id: "bruna", name: "Bruna Nishida", generation: 5, children: [] }
            ]}
          ]
        },
        {
          id: "shiro",
          name: "Helio Nishida",
          nickname: "Shir\u00f3",
          birth: "05/04/1952",
          spouse: "Rosa Fumiko Hirano",
          spouseBirth: "22/09/1954",
          order: 5,
          generation: 3,
          children: [
            { id: "marcel", name: "Marcel Seiti Nishida", birth: "02/05/1980", spouse: "Mariana Yoshida", generation: 4, children: [] },
            { id: "vanessa-mie", name: "Vanessa Mie Nishida Ono", birth: "14/02/1982", spouse: "Ricardo Ono", generation: 4, children: [
              { id: "gabi", name: "Gabi Ono", generation: 5, children: [] }
            ]},
            { id: "hellen-mary", name: "Hellen Mary Nishida Higa", birth: "03/08/1983", spouse: "Marco Higa", generation: 4, children: [
              { id: "felipe-higa", name: "Felipe Higa", generation: 5, children: [] },
              { id: "rafael-higa", name: "Rafael Higa", generation: 5, children: [] },
              { id: "carol-higa", name: "Carol Higa", generation: 5, children: [] }
            ]}
          ]
        },
        {
          id: "tieko",
          name: "Julia Nishida Ono",
          nickname: "Tieko",
          birth: "21/08/1954",
          spouse: "Valter Shiniti Ono",
          spouseBirth: "02/09/1954",
          order: 6,
          generation: 3,
          children: [
            { id: "juliana", name: "Juliana Yurie Ono", birth: "22/04/1982", generation: 4, children: [] },
            { id: "vania", name: "V\u00e2nia Mayumi Ono", birth: "31/03/1985", generation: 4, children: [] },
            { id: "vivianne", name: "Vivianne Tiemi Ono", birth: "17/04/1989", generation: 4, children: [] }
          ]
        },
        {
          id: "rinti",
          name: "Cecilia Nishida Hoshino",
          nickname: "Fumie / Rinti",
          birth: "14/09/1956",
          spouse: "Jair Sussumu Hoshino",
          spouseBirth: "27/01/1960",
          order: 7,
          generation: 3,
          children: [
            { id: "miki", name: "Andrea Miki Hoshino", birth: "08/02/1993", generation: 4, children: [] }
          ]
        }
      ]
    },
    {
      id: "fumiko",
      name: "Fumiko Nishida Kanemoto",
      birth: "27/01/1915",
      spouse: "Mineo Kanemoto",
      spouseBirth: "22/06/1906",
      spouseDeath: "22/07/2001",
      order: 4,
      generation: 2,
      children: [
        {
          id: "takio",
          name: "Takio Kanemoto",
          spouse: "Mutsuko",
          order: 1,
          generation: 3,
          children: [
            { id: "luci", name: "Luci Kanemoto", generation: 4, children: [] },
            { id: "sergio", name: "S\u00e9rgio Kanemoto", generation: 4, children: [] },
            { id: "mary-takio", name: "Mary Kanemoto", generation: 4, children: [] },
            { id: "lie", name: "Lie Kanemoto", generation: 4, children: [] },
            { id: "marcos", name: "Marcos Kanemoto", generation: 4, children: [] }
          ]
        },
        {
          id: "sumaco",
          name: "Sumaco Kanemoto Kondo",
          spouse: "Matsunori Kondo",
          order: 2,
          generation: 3,
          children: [
            { id: "sumie", name: "Sumie Kondo", generation: 4, children: [] },
            { id: "hitomo", name: "Hitomo Kondo", generation: 4, children: [] },
            { id: "akemi", name: "Akemi Kondo", generation: 4, children: [] },
            { id: "satie", name: "Satie Kondo", generation: 4, children: [] },
            { id: "satiro", name: "Satiro Kondo", generation: 4, children: [] }
          ]
        },
        {
          id: "mitie",
          name: "Mitie Kanemoto Honda",
          spouse: "Matsuo Honda",
          order: 3,
          generation: 3,
          children: [
            { id: "jorge-honda", name: "Jorge Honda", generation: 4, children: [] },
            { id: "marcelo-honda", name: "Marcelo Honda", generation: 4, children: [] },
            { id: "marcio-honda", name: "M\u00e1rcio Honda", generation: 4, children: [] }
          ]
        },
        {
          id: "yoshiko",
          name: "Yoshiko Kanemoto",
          spouse: "Minoru",
          order: 4,
          generation: 3,
          children: [
            { id: "celso", name: "Celso", generation: 4, children: [] },
            { id: "hideki", name: "Hideki", generation: 4, children: [] },
            { id: "hiroshi", name: "Hiroshi", generation: 4, children: [] },
            { id: "ricardo-yoshiko", name: "Ricardo", generation: 4, children: [] }
          ]
        },
        {
          id: "alice",
          name: "Alice Tiyoko Kanemoto Kague",
          spouse: "Edson Kague",
          order: 5,
          generation: 3,
          children: [
            { id: "beto", name: "Beto Kague", generation: 4, children: [] },
            { id: "eliane", name: "Eliane Kague", generation: 4, children: [] }
          ]
        },
        {
          id: "paulo-fumiko",
          name: "Paulo Kanemoto",
          spouse: "Adelia Miriko Nishida",
          order: 6,
          generation: 3,
          children: [
            { id: "fernando-paulo", name: "Fernando Takashi Kanemoto", birth: "24/07/1981", generation: 4, children: [] },
            { id: "maira-paulo", name: "Maira Yumi Kanemoto", birth: "05/07/1984", generation: 4, children: [] }
          ]
        }
      ]
    },
    {
      id: "mitsuo",
      name: "Mitsuo Nishida",
      birth: "01/03/1917",
      death: "01/03/1937",
      order: 5,
      generation: 2,
      children: []
    },
    {
      id: "namiko",
      name: "Namiko Nishida Tsunechiro",
      birth: "10/06/1919",
      death: "16/03/2002",
      spouse: "Morito Tsunechiro",
      spouseBirth: "01/06/1915",
      spouseDeath: "11/05/1985",
      order: 6,
      generation: 2,
      children: [
        {
          id: "alfredo",
          name: "Alfredo Tsunechiro",
          nickname: "Eiti",
          spouse: "Tiyoko",
          order: 1,
          generation: 3,
          children: [
            { id: "patricia", name: "Patricia Tsunechiro", generation: 4, children: [] },
            { id: "leandro", name: "Leandro Tsunechiro", generation: 4, children: [] }
          ]
        },
        { id: "tomiko", name: "Maria Alice Tsunechiro", nickname: "Tomiko", order: 2, generation: 3, children: [] },
        { id: "sumiko-namiko", name: "Tereza Cristina Tsunechiro", nickname: "Sumiko", birth: "01/06/1948", order: 3, generation: 3, children: [] },
        {
          id: "yuriko",
          name: "Yuriko Tsunechiro Kotama",
          spouse: "Guenitiro Kotama",
          spouseBirth: "17/08/1956",
          order: 4,
          generation: 3,
          children: [
            { id: "bruno-yuriko", name: "Bruno Kotama", birth: "03/07/1988", generation: 4, children: [] },
            { id: "fausto", name: "Fausto Kotama", birth: "14/04/1990", generation: 4, children: [] }
          ]
        },
        {
          id: "teruo",
          name: "Washington Teruo Tsunechiro",
          spouse: "Fumiko",
          order: 5,
          generation: 3,
          children: [
            { id: "liana", name: "Liana Tsunechiro", birth: "29/04/1991", generation: 4, children: [] },
            { id: "caio", name: "Caio Tsunechiro", generation: 4, children: [] }
          ]
        }
      ]
    },
    {
      id: "tadashi",
      name: "Tadashi Nishida",
      birth: "20/07/1921",
      death: "06/06/2001",
      spouse: "Miyoko Tsunechiro",
      spouseBirth: "10/04/1921",
      spouseDeath: "10/03/2006",
      order: 7,
      generation: 2,
      children: [
        {
          id: "koki",
          name: "Jorge Koki Nishida",
          spouse: "Carolina",
          order: 1,
          generation: 3,
          children: [
            { id: "alexander", name: "Alexander Nishida", generation: 4, children: [] },
            { id: "bruno-koki", name: "Bruno Nishida", generation: 4, children: [] }
          ]
        },
        { id: "nobuo", name: "Carlos Nobuo Nishida", birth: "28/03/1951", order: 2, generation: 3, children: [] },
        {
          id: "yasuo",
          name: "Roberto Yasuo Nishida",
          spouse: "Sonia",
          order: 3,
          generation: 3,
          children: [
            { id: "rodrigo", name: "Rodrigo Nishida", birth: "18/01/1988", generation: 4, children: [] },
            { id: "rafael-yasuo", name: "Rafael Nishida", birth: "21/07/1991", generation: 4, children: [] },
            { id: "lucas", name: "Lucas Nishida", birth: "25/10/1994", generation: 4, children: [] }
          ]
        }
      ]
    },
    {
      id: "akira",
      name: "Akira Nishida",
      birth: "01/11/1925",
      death: "18/08/2016",
      spouse: "Mitsuko Itiyama",
      spouseBirth: "25/07/1930",
      spouseDeath: "17/07/2013",
      order: 8,
      generation: 2,
      children: [
        {
          id: "masako",
          name: "Julieta Massako Nishida Saito",
          spouse: "Shigueru Saito",
          order: 1,
          generation: 3,
          children: [
            { id: "mai", name: "Mai Saito", generation: 4, children: [] },
            { id: "ryo", name: "Ryo Saito", generation: 4, children: [] },
            { id: "shin", name: "Shin Saito", generation: 4, children: [] }
          ]
        },
        {
          id: "kimiko",
          name: "Maria Kimiko Nishida Nazima",
          birth: "06/11/1952",
          spouse: "Ademar Siniti Nazima",
          spouseBirth: "22/10/1953",
          order: 2,
          generation: 3,
          children: [
            { id: "cintia", name: "Cintia Tie Nazima", birth: "29/03/1992", generation: 4, children: [] }
          ]
        },
        {
          id: "miriko",
          name: "Adelia Miriko Nishida Kanemoto",
          birth: "10/09/1954",
          spouse: "Paulo Kanemoto",
          order: 3,
          generation: 3,
          children: [
            { id: "fernando-miriko", name: "Fernando Takashi Kanemoto", birth: "24/07/1981", generation: 4, children: [] },
            { id: "maira-miriko", name: "Maira Yumi Kanemoto", birth: "05/07/1984", generation: 4, children: [] }
          ]
        },
        {
          id: "takeshi",
          name: "Alberto Takeshi Nishida",
          birth: "26/07/1956",
          spouse: "Anita Ozaki",
          spouseBirth: "06/03/1962",
          order: 4,
          generation: 3,
          children: [
            { id: "caio-takeshi", name: "Caio Eiti Nishida", birth: "21/01/1991", generation: 4, children: [] },
            { id: "mateus", name: "Mateus Yudi Nishida", birth: "01/01/1994", generation: 4, children: [] }
          ]
        },
        {
          id: "akio",
          name: "Mauro Akio Nishida",
          spouse: "Nair Leiko Miada",
          order: 5,
          generation: 3,
          children: []
        },
        {
          id: "kiyoshi",
          name: "Eduardo Kiyoshi Nishida",
          spouse: "Claudia Utsunomiya",
          order: 6,
          generation: 3,
          children: []
        }
      ]
    },
    {
      id: "yoshie",
      name: "Yoshie Nishida",
      birth: "28/01/1928",
      death: "04/06/1930",
      order: 9,
      generation: 2,
      children: []
    },
    {
      id: "asawo",
      name: "Asawo Nishida",
      birth: "03/07/1930",
      death: "25/01/2004",
      spouse: "Sadako Ono",
      spouseBirth: "01/10/1932",
      order: 10,
      generation: 2,
      children: [
        {
          id: "kazuo",
          name: "Julio Kazuo Nishida",
          birth: "06/07/1958",
          spouse: "Haedys Yoshiko Takaki",
          spouseBirth: "23/11/1964",
          order: 1,
          generation: 3,
          children: [
            { id: "daniel-kazuo", name: "Daniel Kazuyoshi Takaki Nishida", birth: "05/09/1990", generation: 4, children: [] },
            { id: "thiago-kazuo", name: "Thiago Koji Takaki Nishida", birth: "20/12/1994", generation: 4, children: [] }
          ]
        },
        {
          id: "shinji",
          name: "Nelson Shinji Nishida",
          birth: "02/02/1960",
          spouse: "Lina Massumi Koshimae",
          spouseBirth: "24/08/1962",
          order: 2,
          generation: 3,
          children: [
            { id: "livia", name: "Livia Sayuri Nishida", birth: "07/03/1988", generation: 4, children: [] },
            { id: "nadia", name: "Nadia Mayumi Nishida", birth: "13/06/1990", generation: 4, children: [] },
            { id: "adriana", name: "Adriana Liti Nishida", birth: "10/10/1993", generation: 4, children: [] }
          ]
        },
        {
          id: "mitio",
          name: "Sandro Mitio Nishida",
          birth: "16/12/1961",
          spouse: "Vera Lucia Gomes",
          spouseBirth: "07/04/1969",
          order: 3,
          generation: 3,
          children: [
            { id: "caique", name: "Caique Juniti Nishida", birth: "25/09/1998", generation: 4, children: [] }
          ]
        },
        {
          id: "yoshio",
          name: "Irineu Yoshio Nishida",
          birth: "22/04/1964",
          spouse: "Mitiko Saito",
          spouseBirth: "17/11/1965",
          order: 4,
          generation: 3,
          children: []
        }
      ]
    }
  ]
};

const documentsData = [
  {
    id: "certidao-desembarque",
    title: "Certid\u00e3o de Desembarque",
    description: "Documento oficial de chegada ao Brasil",
    icon: "ship",
    folder: "GENEALOGIA/5.Documentos/Certid\u00e3o Desembarque"
  },
  {
    id: "koseki",
    title: "Certid\u00e3o Japonesa (Koseki)",
    description: "Registro familiar japon\u00eas - Koseki Tohon",
    icon: "scroll",
    folder: "GENEALOGIA/5.Documentos/Certid\u00e3o Japones_Koseki"
  },
  {
    id: "memorial",
    title: "Memorial do Imigrante",
    description: "Registros do Memorial da Imigra\u00e7\u00e3o",
    icon: "landmark",
    folder: "GENEALOGIA/5.Documentos/Memorial Imigrante"
  },
  {
    id: "nomes-japones",
    title: "Nomes em Japon\u00eas",
    description: "Nomes da fam\u00edlia escritos em caracteres japoneses",
    icon: "language",
    folder: "GENEALOGIA/5.Documentos/Nomes em Japones"
  },
  {
    id: "passaporte-benzo",
    title: "Passaporte de Benzo",
    description: "Passaporte original de Benzo Nishida",
    icon: "id-card",
    folder: "GENEALOGIA/5.Documentos/Passaporte Benzo"
  },
  {
    id: "passaporte-juichi",
    title: "Passaporte de Juichi",
    description: "Passaporte original de Juichi Nishida",
    icon: "id-card",
    folder: "GENEALOGIA/5.Documentos/Passaporte Juichi"
  },
  {
    id: "registro-juichi",
    title: "Registro de Juichi",
    description: "Registro civil de Juichi Nishida",
    icon: "file-text",
    folder: "GENEALOGIA/5.Documentos/Registro Juichi"
  }
];

// Mapeamento de fotos: id do membro → pasta e lista de arquivos
const photosMap = {
  "juichi": { folder: "fotos/juichi", files: ["image1.jpeg","image2.jpeg","image3.jpeg","image4.jpeg","image5.jpeg","image6.jpeg","image7.jpeg","image8.jpeg","image9.jpeg"] },
  "tomio": { folder: "fotos/tomio", files: ["image1.jpeg","image2.jpeg"] },
  "yosuke": { folder: "fotos/yosuke", files: ["image1.jpeg"] },
  "mariko": { folder: "fotos/jonen", files: ["image1.jpeg","image2.jpeg","image3.jpeg","image4.jpeg"] },
  "shintaro": { folder: "fotos/shintaro", files: ["image1.jpeg"] },
  "kenjiro": { folder: "fotos/kenjiro", files: ["image1.jpeg"] },
  "sumiko-tomio": { folder: "fotos/aso", files: ["image1.jpeg"] },
  "ayako": { folder: "fotos/ayako", files: ["image1.jpeg"] },
  "benzo": { folder: "fotos/benzo", files: ["image1.jpg","image2.jpeg","image3.jpeg"] },
  "mario": { folder: "fotos/mario", files: ["image1.jpeg","image2.jpeg","image3.jpeg","image4.jpeg","image5.jpeg"] },
  "mario-augusto": { folder: "fotos/hiro", files: ["image1.jpeg"] },
  "fabia": { folder: "fotos/chen", files: ["image1.jpeg","image2.jpeg"] },
  "paula": { folder: "fotos/paulo-kun", files: ["image1.jpeg","image2.jpeg"] },
  "edson-mario": { folder: "fotos/edson-mario", files: ["image1.jpeg","image2.jpeg","image3.jpeg"] },
  "luiz": { folder: "fotos/luiz", files: ["image1.jpeg","image2.jpeg","image3.jpeg","image4.jpeg"] },
  "shiro": { folder: "fotos/shiro", files: ["image1.jpeg","image2.jpeg","image3.jpeg"] },
  "vanessa-mie": { folder: "fotos/ricardo", files: ["image1.jpeg"] },
  "hellen-mary": { folder: "fotos/marco", files: ["image1.jpeg","image2.jpeg"] },
  "tieko": { folder: "fotos/valter", files: ["image1.jpeg","image2.jpeg","image3.jpeg","image4.jpeg"] },
  "rinti": { folder: "fotos/jair", files: ["image1.jpeg","image2.jpeg"] },
  "fumiko": { folder: "fotos/mineo", files: ["image1.jpeg","image2.jpeg","image3.jpeg"] },
  "alice": { folder: "fotos/edson-alice", files: ["image1.jpeg"] },
  "paulo-fumiko": { folder: "fotos/takao-paulo", files: ["image1.jpeg"] },
  "namiko": { folder: "fotos/tsunechiro", files: ["image1.jpeg","image2.jpeg","image3.jpeg","image4.jpeg"] },
  "alfredo": { folder: "fotos/alfredo", files: ["image1.jpeg"] },
  "teruo": { folder: "fotos/teruo", files: ["image1.jpeg"] },
  "tadashi": { folder: "fotos/tadashi", files: ["image1.jpeg","image2.jpeg","image3.jpeg","image4.jpeg"] },
  "koki": { folder: "fotos/koki", files: ["image1.jpeg","image2.jpeg"] },
  "akira": { folder: "fotos/akira", files: ["image1.jpeg","image2.jpeg","image3.jpeg","image4.jpeg"] },
  "masako": { folder: "fotos/saito", files: ["image1.jpeg","image2.jpeg"] },
  "kimiko": { folder: "fotos/nazima", files: ["image1.jpeg","image2.jpeg"] },
  "miriko": { folder: "fotos/takao-miriko", files: ["image1.jpeg"] },
  "takeshi": { folder: "fotos/takeshi", files: ["image1.jpeg","image2.jpeg"] },
  "akio": { folder: "fotos/akio", files: ["image1.jpeg","image2.jpeg"] },
  "kiyoshi": { folder: "fotos/kiyoshi", files: ["image1.jpeg","image2.jpeg"] },
  "asawo": { folder: "fotos/asawo", files: ["image1.jpeg","image2.jpeg","image3.jpeg"] },
  "kazuo": { folder: "fotos/kazuo", files: ["image1.jpeg","image2.jpeg","image3.jpeg"] },
  "shinji": { folder: "fotos/shinji", files: ["image1.jpeg","image2.jpeg","image3.jpeg","image4.jpeg","image5.jpeg"] },
  "mitio": { folder: "fotos/mitio", files: ["image1.jpeg"] },
  "yoshio": { folder: "fotos/yoshio", files: ["image1.jpeg","image2.jpeg"] },
  "maira-paulo": { folder: "fotos/maira-paulo", files: ["FB_IMG_1457034718372_resized.jpg"] },
  "maira-miriko": { folder: "fotos/maira-miriko", files: ["FB_IMG_1457034718372_resized.jpg"] }
};

// Mapeamento de documentos da genealogia: id do membro → nome do arquivo
const memberDocsMap = {
  "juichi": "Familia Juichi",
  "tomio": "Familia Tomio",
  "yosuke": "Familia Yosuke",
  "norio": "Familia Norio",
  "koji": "Familia Koji",
  "mariko": "Familia Jonen",
  "tissa": "Familia Edson",
  "ely": "Familia Zeca",
  "shintaro": "Familia Shintaro",
  "kenjiro": "Familia Kenjiro",
  "sumiko-tomio": "Familia Aso",
  "yumi": "Familia Dalton",
  "ayako": "Familia Ayako",
  "benzo": "Familia Benzo",
  "mario": "Fam\u00edlia Mario",
  "mario-augusto": "Familia Hiro",
  "yurian": "Familia Yurian",
  "fabia": "Familia Chen",
  "paula": "Familia Paulo Kun",
  "edson-mario": "Familia Edson Nishida",
  "luiz": "Familia Luiz",
  "milton": "Familia Milton",
  "shiro": "Familia Shiro",
  "marcel": "Familia Marcel",
  "vanessa-mie": "Familia Ricardo",
  "hellen-mary": "Familia Marco",
  "tieko": "Familia Valter Ono",
  "rinti": "Familia Jair Hoshino",
  "fumiko": "Familia Mineo",
  "takio": "Familia Takio",
  "sumaco": "Familia Kondo",
  "mitie": "Familia Honda",
  "yoshiko": "Familia Minoru",
  "alice": "Familia Edson",
  "paulo-fumiko": "Familia Takao",
  "namiko": "Familia Morito Tsunechiro",
  "alfredo": "Familia Alfredo Tsunechiro",
  "yuriko": "Familia Guenitiro",
  "teruo": "Familia Teruo Tsunechiro",
  "tadashi": "Familia Tadashi",
  "koki": "Familia Koki",
  "yasuo": "Familia Yasuo",
  "akira": "Familia Akira",
  "masako": "Familia Saito",
  "kimiko": "Familia Nazima",
  "miriko": "Familia Takao",
  "takeshi": "FamiliaTakeshi",
  "akio": "Familia Akio",
  "kiyoshi": "Familia Kiyoshi",
  "asawo": "Familia Asawo",
  "kazuo": "Familia Kazuo",
  "shinji": "Familia Shinji",
  "mitio": "Familia Mitio",
  "yoshio": "Familia Yoshio"
};

const docPhotosMap = {
  "certidao-desembarque": { folder: "fotos/documentos/certidao-desembarque", files: ["scan0001.jpg"] },
  "koseki": { folder: "fotos/documentos/koseki", files: ["Foto0002.jpg","img040.jpg","img041.jpg","img042.jpg","img043.jpg","img044.jpg","img045.jpg","img047.jpg","scan0009.jpg"] },
  "memorial": { folder: "fotos/documentos/memorial", files: ["Imagem 167.jpg","Imagem 168.jpg","scan0002.jpg"] },
  "nomes-japones": { folder: "fotos/documentos/nomes-japones", files: ["scan0011.jpg"] },
  "passaporte-benzo": { folder: "fotos/documentos/passaporte-benzo", files: ["doc0002.jpg","doc0003.jpg","doc0004.jpg","doc0005.jpg","doc0006.jpg"] },
  "passaporte-juichi": { folder: "fotos/documentos/passaporte-juichi", files: ["img30.jpg","img031.jpg","img032.jpg","img033.jpg","img34.jpg","img035.jpg","img036.jpg","img037.jpg"] },
  "registro-juichi": { folder: "fotos/documentos/registro-juichi", files: ["doc0001.jpg"] }
};

const galleryData = [
  {
    id: "encontros",
    title: "Encontros da Fam\u00edlia",
    description: "Fotos hist\u00f3ricas dos encontros da fam\u00edlia Nishida, desde o Jap\u00e3o at\u00e9 as reuni\u00f5es em Tup\u00e3 e Irapuru",
    folder: "fotos/galeria/encontros",
    photos: [
      { file: "image1.jpg", caption: "A fam\u00edlia no Jap\u00e3o \u2014 Em p\u00e9: Ayako e Juichi / Sentados: Koyo, Tadashi, Benzo, Namiko, Fumiko e Mitsuo" },
      { file: "image2.jpg", caption: "Fam\u00edlia Juichi Nishida \u2014 Atr\u00e1s: Benzo, Fumiko, Namiko e Mitsuo / Frente: Akira, Juichi, Asawo, Koyo e Tadashi" },
      { file: "image3.jpg", caption: "" },
      { file: "image4.jpg", caption: "Familiares em Tup\u00e3 (1948) \u2014 Em p\u00e9: Sumako, Takio, Ayako e Massako / Sentados: Mitie, Sekiko, Kenji, Benzo, Mario, Yoshiko, Fumiko e Alice" },
      { file: "image5.jpg", caption: "Fam\u00edlia Reunida em Tup\u00e3 (1949) \u2014 Atr\u00e1s: Akira, Ko Kanemoto, Asawo, Mario, Benzo, Mineo Kanemoto e Tadashi / Frente: Sumako, Yoshiko, Ayako, Koyo, Juichi, Sekiko, Kenji, Fumiko, Alice, Mitie e Takio" },
      { file: "image6.jpg", caption: "A Fam\u00edlia em Irapuru \u2014 Atr\u00e1s: Benzo, Ko Kanemoto, Asawo e Akira / Frente: Mario, Luiz, Sekiko, Tieko (colo), Shir\u00f3, Koyo, Kenji, Juichi, Kimiko, Mitsuko, Miriko (colo) e Masako" },
      { file: "image7.jpg", caption: "Casamento Mitsuko e Akira" },
      { file: "image8.jpg", caption: "Casamento Sadako e Asawo" },
      { file: "image9.jpg", caption: "" },
      { file: "image10.jpg", caption: "" },
      { file: "image11.jpg", caption: "" },
      { file: "image12.jpg", caption: "" },
      { file: "image13.jpg", caption: "Fam\u00edlia Mineo Kanemoto \u2014 Sumako, Fumiko, Takao (colo), Takio, Mitie, Mineo Kanemoto, Alice e Yoshiko" },
      { file: "image14.jpg", caption: "Fam\u00edlia Morito Tsunechiro \u2014 Teruo, Tomiko, Sumiko, Namiko, Morito Tsunechiro, Yuriko e Alfredo" },
      { file: "image15.jpg", caption: "Fam\u00edlia Tadashi Nishida \u2014 Yasuo, Miyoko, Koki, Tadashi e Nobuo" },
      { file: "image16.jpg", caption: "Fam\u00edlia Akira Nishida \u2014 Atr\u00e1s: Takeshi, Masako, Kimiko e Miriko / Frente: Mitsuko, Kiyoshi, Akira e Akio" },
      { file: "image17.jpg", caption: "A Fam\u00edlia na ch\u00e1cara em Irapuru" },
      { file: "image18.jpg", caption: "Fam\u00edlias Benzo e Asawo Nishida \u2014 Atr\u00e1s: Luiz, Mario, Kazuo, Tieko, Asawo, Kenji e Shir\u00f3 / Frente: Rinti, Sadako, Benzo, Sekiko, Ayako, Yoshio, Mitio e Shinji" },
      { file: "image19.jpg", caption: "Fam\u00edlias Benzo e Asawo" },
      { file: "image20.jpg", caption: "Irm\u00e3os Nishida (1\u00aa Gera\u00e7\u00e3o) \u2014 Atr\u00e1s: Tadashi, Benzo, Akira e Tomio / Frente: Namiko, Fumiko, Ayako e Asawo" },
      { file: "image21.jpg", caption: "Familiares em frente \u00e0 casa \u2014 Em p\u00e9: Kazuo, Sekiko, Tomio, Ayako, Namiko, Sadako, Mitsuko, Haruko, Mario, Jonen e Morito Tsunechiro / Crian\u00e7as: Mitio, Yoshio, Shizue, Tissa, Kiyoshi, Akio, Eri e Mie" },
      { file: "image22.jpg", caption: "Fam\u00edlia em frente \u00e0 casa \u2014 Atr\u00e1s: Ayako, Kenji, Benzo, Shinji, Sadako e Rinti / Meio: Morito, Mitsuko, Namiko, Sekiko, Tieko, Haruko e Akio / Frente: Akira, Kiyoshi, Dyu e Yoshio" },
      { file: "image23.jpg", caption: "Em frente \u00e0 parreira \u2014 Atr\u00e1s: Takeshi, Mitsuko, Morito, Benzo, Asawo, Ayako, Sadako, Sekiko, Haruko, Namiko e Shir\u00f3 / Frente: Akira, Mitio, Kiyoshi, Dyu, Shinji, Tieko, Yoshio, Rinti e Akio" },
      { file: "image24.jpg", caption: "Em frente \u00e0 casa \u2014 Sekiko, Rinti, Yoshio, Haruko, Hiro, Benzo, Ayako e Akio" },
      { file: "image25.jpg", caption: "" }
    ]
  },
  {
    id: "encontros2",
    title: "Encontros - Nova Fase",
    description: "Encontros mais recentes da fam\u00edlia, incluindo reuni\u00f5es em Irapuru (2010 e 2016) e missas comemorativas",
    folder: "fotos/galeria/encontros2",
    photos: [
      { file: "image1.JPG", caption: "Em Irapuru, 24/01/2010" },
      { file: "image2.JPG", caption: "" },
      { file: "image3.JPG", caption: "" },
      { file: "image4.JPG", caption: "" },
      { file: "image5.JPG", caption: "" },
      { file: "image6.JPG", caption: "2\u00ba Encontro \u2014 Atr\u00e1s: Kazuo, Tian, Sadako, Yasuo, Mario, Alfredo e Akio / Frente: Takao, Jorge, Akira e Takeshi" },
      { file: "image7.JPG", caption: "2\u00ba Encontro \u2014 Atr\u00e1s: Rosa, Chako, Tiyoko, Sumiko, Aedys, Ayako, Tieko, Rinti, Fumiko, Sonia, Nair e Miriko / Frente: Taeko, Haruko, Akira, Tomiko, Kimiko, Yuriko e Miriko" },
      { file: "image8.JPG", caption: "Missa de 50 anos de Juichi Nishida (1995)" },
      { file: "image9.JPG", caption: "Em Irapuru, 25/01/2016 \u2014 Atr\u00e1s: Haruko, Caique, Daniel, Kazuo, Luiz, Tomiko, Nobuo, Valter e Tieko / Frente: Mario, Alfredo, Yuriko, Sadako, Thiago, Emi, Mitio e Rinti" },
      { file: "image10.jpg", caption: "Em Irapuru, 08/10/2016" },
      { file: "image11.jpg", caption: "Em Irapuru, 08/10/2016" }
    ]
  },
  {
    id: "lembrancas",
    title: "Lembran\u00e7as da Inf\u00e2ncia",
    description: "Fotos da inf\u00e2ncia da 2\u00aa e 3\u00aa gera\u00e7\u00e3o em Irapuru \u2014 momentos na casa de Akira-san, ao lado da m\u00e1quina de arroz",
    folder: "fotos/galeria/lembrancas",
    photos: [
      { file: "image1.jpg", caption: "Emilia" },
      { file: "image2.jpg", caption: "Mario" },
      { file: "image3.jpg", caption: "Luiz, Mam\u00e3e, Mario, Obaatian, Shiro e Paulo" },
      { file: "image4.jpg", caption: "" },
      { file: "image5.JPG", caption: "Casa de Akira-san ao lado da M\u00e1quina de Arroz" },
      { file: "image6.jpg", caption: "" },
      { file: "image7.jpeg", caption: "Luiz, Mario e Paulo" },
      { file: "image8.jpeg", caption: "Rinti e Tieko" },
      { file: "image9.jpg", caption: "Paulo, Luiz, Shiro, Mario" },
      { file: "image10.jpg", caption: "" },
      { file: "image11.jpg", caption: "" },
      { file: "image12.jpg", caption: "Mario" },
      { file: "image13.jpg", caption: "Paulo" },
      { file: "image14.jpg", caption: "Luiz" },
      { file: "image15.jpg", caption: "Shiro" },
      { file: "image16.jpg", caption: "Tieko" },
      { file: "image17.jpg", caption: "Rinti" },
      { file: "image18.jpg", caption: "Mitio" },
      { file: "image19.jpg", caption: "Yoshio" },
      { file: "image20.jpg", caption: "Diu e Shinji" },
      { file: "image21.jpg", caption: "Takeshi e Diu" },
      { file: "image22.jpeg", caption: "Luiz e Mario" },
      { file: "image23.jpg", caption: "Mario, Luiz, Shiro e Rinti" },
      { file: "image24.jpg", caption: "" },
      { file: "image25.jpg", caption: "" },
      { file: "image26.jpg", caption: "" },
      { file: "image27.jpg", caption: "" },
      { file: "image28.jpg", caption: "Takao" },
      { file: "image29.jpg", caption: "Teruo e Alfredo" },
      { file: "image30.jpg", caption: "Alfredo e Mario" },
      { file: "image31.jpg", caption: "Masako e Kimiko" },
      { file: "image32.jpg", caption: "Masako, Kimiko, Tieko, Mario, Luiz e Shiro" },
      { file: "image33.jpg", caption: "Diu, Yoshio e Mitio" },
      { file: "image34.jpg", caption: "Diu, Shinji e Yoshio" },
      { file: "image35.JPG", caption: "Diu, Tieko, Mitio, Rinti e Shinji" },
      { file: "image36.jpg", caption: "Akio, Mitio, Diu e Takeshi" },
      { file: "image37.jpg", caption: "Yosuke, Rinti, Shinji, Takeshi e Diu" },
      { file: "image38.jpg", caption: "Ely, Tissa e Rinti" },
      { file: "image39.jpg", caption: "Diu, Shiro, Shinji e Rinti" },
      { file: "image40.jpg", caption: "Shiro, Luiz, Nobuo, Shu e Koki" },
      { file: "image41.jpg", caption: "Masako, Sumiko e Kimiko" },
      { file: "image42.jpg", caption: "Mariko e Sumiko" },
      { file: "image43.jpg", caption: "Takeshi, Tieko, Miriko e Rinti" },
      { file: "image44.jpg", caption: "Tieko" },
      { file: "image45.jpg", caption: "Takeshi, Mie, Luiz, Tissa, Miriko e Rinti" },
      { file: "image46.jpg", caption: "Akio" },
      { file: "image47.jpg", caption: "" },
      { file: "image48.jpg", caption: "" },
      { file: "image49.jpg", caption: "" },
      { file: "image50.jpg", caption: "" },
      { file: "image51.jpg", caption: "" },
      { file: "image52.jpg", caption: "" },
      { file: "image53.jpeg", caption: "" }
    ]
  }
];

function getMainPhoto(id) {
  const p = photosMap[id];
  return p ? `${p.folder}/${p.files[0]}` : null;
}

function getAllPhotos(id) {
  const p = photosMap[id];
  return p ? p.files.map(f => `${p.folder}/${f}`) : [];
}

function countMembers(node) {
  let count = 1;
  if (node.children) {
    node.children.forEach(child => {
      count += countMembers(child);
    });
  }
  return count;
}

function getGenerationCount(node, depth = 1) {
  let maxDepth = depth;
  if (node.children) {
    node.children.forEach(child => {
      const childDepth = getGenerationCount(child, depth + 1);
      if (childDepth > maxDepth) maxDepth = childDepth;
    });
  }
  return maxDepth;
}

const totalMembers = countMembers(familyData);
const totalGenerations = getGenerationCount(familyData);
const directChildren = familyData.children.length;
