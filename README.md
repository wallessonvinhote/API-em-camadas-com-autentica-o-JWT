# API de Clientes, Produtos e Serviços — Arquitetura em Camadas + JWT

Evolução da API da aula anterior (**Gerenciamento de Clientes, Produtos e Serviços**) aplicando:

1. **Arquitetura em camadas**: `config/`, `middlewares/`, `routes/`, `controllers/`, `services/` e `repositories/`.
2. **Autenticação e autorização** com **JWT** e controle de acesso por perfil (`admin` e `operador`).

Tecnologias: Node.js (ES Modules), Express 5, jsonwebtoken, bcryptjs.

---

## Árvore de pastas

```text
projeto-api-camadas/
├── bin/
│   └── www.js                  # Inicialização do servidor HTTP
├── config/
│   └── authConfig.js           # Chave secreta JWT e tempo de expiração
├── controllers/
│   ├── authController.js       # Controlador de login
│   ├── clienteController.js    # Controlador HTTP de clientes
│   ├── produtoController.js    # Controlador HTTP de produtos
│   └── servicoController.js    # Controlador HTTP de serviços
├── data/
│   ├── cliente.json            # Base de dados inicial
│   ├── produto.json            # Base de dados inicial
│   └── servico.json            # Base de dados inicial
├── middlewares/
│   ├── authMiddleware.js       # autenticar (401) e autorizar(...perfis) (403)
│   └── errorHandler.js         # Tratamento global de erros e 404
├── repositories/
│   ├── clienteRepository.js    # Acesso e manipulação dos dados de clientes
│   ├── produtoRepository.js    # Acesso e manipulação dos dados de produtos
│   └── servicoRepository.js    # Acesso e manipulação dos dados de serviços
├── routes/
│   ├── authRouter.js           # Rota POST /auth/login
│   ├── clienteRouter.js        # Rotas /cliente
│   ├── produtoRouter.js        # Rotas /produto
│   └── servicoRouter.js        # Rotas /servico
├── services/
│   ├── authService.js          # Validação de credenciais (bcrypt) e geração de JWT
│   ├── clienteService.js       # Regras de negócio de clientes
│   ├── produtoService.js       # Regras de negócio de produtos
│   └── servicoService.js       # Regras de negócio de serviços
├── .gitignore
├── app.js                      # Configuração central do Express (export default app)
├── insomnia_colecao.json       # Coleção do Insomnia com todas as requisições
├── package.json
├── package-lock.json
├── prints/                     # Capturas de tela dos testes no Insomnia
└── README.md
```

## Responsabilidade de cada camada

| Camada | O que faz |
| :--- | :--- |
| `routes/` | Mapeia os caminhos HTTP e encadeia `autenticar` e `autorizar(...)` antes do controller. |
| `controllers/` | Recebe `req`/`res`, extrai `body` e `params`, chama o service e responde com o status certo (`200`, `201`). |
| `services/` | Regras de negócio e validações (nome vazio, preço `<= 0`, registro inexistente). Lança erros com `status` 400/401/404. Não usa `req` nem `res`. |
| `repositories/` | Única camada que lê `data/*.json` e manipula os arrays (`find`, `push`, `splice`). |
| `middlewares/` | `autenticar` (401), `autorizar(...perfis)` (403), rota inexistente (404) e erro global. |
| `config/` | `JWT_SECRET` e `JWT_EXPIRES_IN`. |

Fluxo de uma requisição protegida:

```text
Requisição → routes → autenticar → autorizar → controller → service → repository → data/*.json
```

> Os dados ficam em memória: o que for criado, alterado ou apagado volta ao original quando o servidor reinicia.

---

## Como executar

Pré-requisito: **Node.js 18 ou superior**.

```bash
# 1. Instalar as dependências
npm install

# 2. Iniciar o servidor
npm start
```

O servidor sobe em **http://localhost:3000**.

Opcional: `npm run dev` reinicia o servidor sozinho a cada alteração no código.

---

## Usuários de teste

| Perfil | E-mail | Senha |
| :--- | :--- | :--- |
| `admin` | `admin@empresa.com` | `123456` |
| `operador` | `operador@empresa.com` | `123456` |

As senhas ficam guardadas apenas como hash bcrypt em `services/authService.js`.

---

## Autenticação

### `POST /auth/login`

Requisição:

```http
POST http://localhost:3000/auth/login
Content-Type: application/json

{
  "email": "admin@empresa.com",
  "senha": "123456"
}
```

Resposta `200 OK`:

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "tipo": "Bearer",
  "expiraEm": "1h",
  "usuario": { "id": 1, "nome": "Administrador", "email": "admin@empresa.com", "role": "admin" }
}
```

E-mail ou senha errados retornam `401 Unauthorized`.

### Usando o token nas rotas protegidas

Envie o token no cabeçalho `Authorization`:

```http
Authorization: Bearer <token>
```

Exemplo:

```http
POST http://localhost:3000/cliente/create
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "nome": "Diego Ramos",
  "email": "diego@email.com",
  "telefone": "(92) 99444-5566"
}
```

No Insomnia, Postman ou Thunder Client: aba **Auth → Bearer Token** e cole o token.

---

## Rotas e permissões

| Operação | Rotas | Acesso |
| :--- | :--- | :--- |
| Login | `POST /auth/login` | Público |
| Listar todos | `GET /cliente`, `GET /produto`, `GET /servico` | Público (sem token) |
| Cadastrar | `POST /cliente/create`, `POST /produto/create`, `POST /servico/create` | `admin` ou `operador` |
| Atualizar | `PUT` e `PATCH` em `/cliente/update/:id`, `/produto/update/:cod`, `/servico/update/:id` | `admin` ou `operador` |
| Deletar | `DELETE /cliente/delete/:id`, `/produto/delete/:id`, `/servico/delete/:id` | Somente `admin` |

- `PUT` substitui o registro: nome (e preço, em produto/serviço) são obrigatórios.
- `PATCH` atualiza apenas os campos enviados.
- Em produto, o identificador é o campo `cod`. Tanto `/update/:cod` quanto `/delete/:id` recebem esse código.

### Campos aceitos

| Recurso | Campos |
| :--- | :--- |
| Cliente | `nome` (obrigatório), `email`, `telefone` |
| Produto | `nome` (obrigatório), `preco` (número > 0, obrigatório), `estoque` (inteiro ≥ 0) |
| Serviço | `nome` (obrigatório), `preco` (número > 0, obrigatório), `duracaoHoras` (número > 0) |

### Códigos de resposta

| Código | Quando |
| :--- | :--- |
| `200` | Listagem, login, atualização ou exclusão com sucesso |
| `201` | Cadastro com sucesso |
| `400` | Dados inválidos (nome vazio, preço ≤ 0, id inválido, JSON mal formatado) |
| `401` | Sem token, token inválido/expirado ou login incorreto |
| `403` | Perfil sem permissão (ex.: operador tentando deletar) |
| `404` | Registro ou rota não encontrados |

---

## Roteiro de testes (evidências)

1. **Login gerando o token (`200 OK`)**
   `POST /auth/login` com `admin@empresa.com` / `123456`. Repita com `operador@empresa.com` e guarde os dois tokens.

2. **Criar sem token (`401 Unauthorized`)**
   `POST /cliente/create` sem cabeçalho `Authorization`, body `{ "nome": "Teste" }`.

3. **Deletar com token de operador (`403 Forbidden`)**
   `DELETE /cliente/delete/1` com `Authorization: Bearer <token do operador>`.

4. **Deletar com token de admin (`200 OK`)**
   `DELETE /cliente/delete/1` com `Authorization: Bearer <token do admin>`.

### Evidências (Insomnia)

**1. Login gerando o token JWT — `200 OK`**

![Login 200](prints/01-login-200.jpg)

**2. Criar cliente sem token — `401 Unauthorized`**

![Sem token 401](prints/02-criar-sem-token-401.jpg)

**3. Deletar com token de operador — `403 Forbidden`**

![Operador 403](prints/03-deletar-operador-403.jpg)

**4. Deletar com token de admin — `200 OK`**

![Admin 200](prints/04-deletar-admin-200.jpg)

### Coleção pronta para o Insomnia

O arquivo `insomnia_colecao.json` traz as 21 requisições, já organizadas em pastas (Login, Prints da atividade, Clientes, Produtos e Serviços).

1. No Insomnia: **Import → File** e escolha `insomnia_colecao.json`.
2. Confira se o ambiente tem a variável `base_url` = `http://localhost:3000`.
3. Envie primeiro as duas requisições de **Login**. As outras usam o token da resposta do login automaticamente.

### Teste rápido pelo terminal (curl)

```bash
# Login
curl -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d "{\"email\":\"admin@empresa.com\",\"senha\":\"123456\"}"

# Criar sem token → 401
curl -X POST http://localhost:3000/cliente/create -H "Content-Type: application/json" -d "{\"nome\":\"Teste\"}"

# Deletar com token → troque <TOKEN>
curl -X DELETE http://localhost:3000/cliente/delete/1 -H "Authorization: Bearer <TOKEN>"
```

---

## Autor

Wallesson Vinhote — Engenharia de Software, Centro Universitário Fametro.
