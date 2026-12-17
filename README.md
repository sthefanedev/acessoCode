# ACESSO CODE

**Acesso ao conhecimento. Caminhos para o futuro.**

O ACESSO CODE é uma plataforma desenvolvida para facilitar o acesso a oportunidades de aprendizado gratuito na área de tecnologia.

A proposta é reunir cursos gratuitos de diferentes instituições em um único ambiente, ajudando estudantes, iniciantes e pessoas em transição de carreira a encontrar oportunidades de aprendizado e desenvolver novas habilidades.

Mais do que listar cursos, o projeto busca tornar a educação tecnológica mais acessível, organizada e inclusiva.

## Objetivo do projeto

Democratizar o acesso à educação tecnológica por meio de uma plataforma intuitiva, acessível e organizada, reduzindo as dificuldades encontradas por quem deseja começar a estudar tecnologia.

## Funcionalidades

- **Exploração de cursos:** catálogo de oportunidades gratuitas de aprendizado.
- **Categorias:** organização por áreas de conhecimento.
- **Filtros:** facilitação da busca por cursos de interesse.
- **Trilhas de aprendizagem:** sugestões de caminhos de estudo por nível de conhecimento, sem obrigatoriedade de sequência.
- **Favoritos:** possibilidade de salvar cursos de interesse.
- **Acesso externo:** direcionamento para as plataformas oficiais das instituições.
- **Acessibilidade:** preocupação com uma experiência inclusiva e fácil de utilizar.

## Áreas de conhecimento

- Programação
- Design
- Dados
- Segurança
- Redes
- Design de Produto
- Inteligência Artificial

## Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| React | Construção da interface |
| JavaScript | Lógica e interatividade |
| HTML5 | Estrutura das páginas |
| CSS3 | Estilização e responsividade |
| Vite | Ambiente de desenvolvimento |
| Git e GitHub | Versionamento |

## Estrutura do projeto

```text
acessoCode/
├── public/
├── src/
│   ├── components/
│   ├── data/
│   ├── pages/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Como executar o projeto

**1. Clone o repositório**

```bash
git clone https://github.com/sthefanedev/acessoCode.git
```

**2. Entre na pasta**

```bash
cd acessoCode
```

**3. Instale as dependências**

```bash
npm install
```

**4. Inicie o ambiente de desenvolvimento**

```bash
npm run dev
```

Acesse o endereço apresentado no terminal, normalmente `http://localhost:5173`.

## Arquitetura

O projeto está organizado em duas aplicações independentes:

- **Front-end:** interface pública desenvolvida com React e Vite.
- **Back-end administrativo:** aplicação em PHP com banco de dados MySQL, responsável pelo gerenciamento de cursos, instituições, categorias e importações.

Essa separação permite organizar e evoluir cada parte da plataforma de forma independente.

## Propósito

O ACESSO CODE nasceu da ideia de que aprender tecnologia não deveria depender de conhecer as plataformas certas ou saber onde procurar oportunidades.

A plataforma pretende aproximar pessoas do conhecimento, facilitar descobertas e ampliar o acesso à educação.

---

**ACESSO CODE — Conhecimento abre caminhos.**

*Projeto independente desenvolvido para fins de aprendizado, prática de desenvolvimento web e construção de portfólio.*
