# Auth JWT - Projeto de Estudo

Projeto desenvolvido para aprendizado e prática de autenticação JWT (JSON Web Tokens) com Node.js e Fastify.

## 🚀 Tecnologias Utilizadas

[![Node.js](https://img.shields.io/badge/Node.js-303030?logo=nodedotjs&logoColor=white&style=for-the-badge)](#)&nbsp;
[![JavaScript](https://img.shields.io/badge/JavaScript-303030?logo=javascript&logoColor=white&style=for-the-badge)](#)&nbsp;
[![Fastify](https://img.shields.io/badge/Fastify-303030?logo=fastify&logoColor=white&style=for-the-badge)](#)&nbsp;
[![JWT](https://img.shields.io/badge/JWT-303030?logo=jsonwebtokens&logoColor=white&style=for-the-badge)](#)&nbsp;
[![Zod](https://img.shields.io/badge/Zod-303030?logo=zod&logoColor=white&style=for-the-badge)](#)&nbsp;
[![MySQL](https://img.shields.io/badge/MySQL-303030?logo=mysql&logoColor=white&style=for-the-badge)](#)&nbsp;
[![Git](https://img.shields.io/badge/Git-303030?logo=git&logoColor=white&style=for-the-badge)](#)

## 📋 Pré-requisitos

- Node.js >= 18.x
- MySQL >= 8.0
- npm ou yarn

## ⚙️ Configuração

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd auth-jwt
```

2. Instale as dependências:
```bash
npm install
```

3. Copie o arquivo de exemplo e configure as variáveis de ambiente:
```bash
cp .env.example .env
```

4. Edite o arquivo `.env` com suas credenciais

## 🔑 Variáveis de Ambiente

| Variável | Descrição | Exemplo |
|----------|-----------|---------|
| `DATABASE_URL` | URL de conexão com MySQL | `mysql://user:pass@localhost:3306/auth_db` |
| `JWT_ACCESS_SECRET` | Segredo para token de acesso | `seu-segredo-acesso` |
| `JWT_REFRESH_SECRET` | Segredo para token de refresh | `seu-segredo-refresh` |

## 🏃‍♂️ Executando o Projeto

```bash
npm run dev
```

O servidor iniciará em `http://localhost:3000`

## 📚 Estrutura do Projeto

```
src/
├── lib/
│   └── jwt.js              # Geração e verificação de tokens
├── modules/
│   ├── auth/
│   │   ├── auth.controller.js
│   │   ├── auth.service.js
│   │   └── auth.routes.js
│   └── users/
│       ├── users.controller.js
│       ├── users.service.js
│       └── users.routes.js
├── plugin/
│   ├── db.js               # Conexão com MySQL
│   └── error-handler.js    # Tratamento de erros
├── schemas/
│   ├── auth.schema.js      # Validação de auth
│   └── users.schema.js     # Validação de usuários
├── hooks/
│   └── verify.jwt.js       # Middleware de verificação JWT
├── utils/
│   └── hash.js             # Funções de hash/bcrypt
└── server.js               # Entry point
```

## 🔐 Endpoints da API

### Autenticação
| Método | Rota | Descrição |
|--------|------|-----------|
| `POST` | `/login` | Login e obtenção de tokens (access + refresh) |
| `POST` | `/refresh` | Renovar tokens expirados |

### Usuários
| Método | Rota | Descrição |
|--------|------|-----------|
| `POST` | `/users` | Criar novo usuário (registro) |
| `GET` | `/users/me` | Obter dados do usuário atual (protegido com JWT) |

## 📖 Conceitos JWT Aprendidos

- **Access Token**: Token de curta duração (15min) para autenticação
- **Refresh Token**: Token de longa duração (3 dias) para renovar acesso
- **Assinatura HMAC**: Uso de HS256 para assinar tokens
- **Payload**: Dados codificados no token (sub, iat, iss, exp)
- **Verificação**: Validação de assinatura e expiration

## 🎯 Objetivos de Aprendizado

- [x] Implementar geração de JWT tokens
- [x] Implementar verificação de tokens
- [x] Criar sistema de refresh token
- [x] Proteger rotas com middleware JWT
- [x] Hash de senhas com bcrypt
- [x] Validação de dados com Zod
- [ ] Implementar blacklist de tokens
- [ ] Adicionar testes automatizados

## 📝 Licença

MIT
