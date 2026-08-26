# 💰 API de Controle Financeiro

Uma API REST desenvolvida em **NestJS** para controle de finanças pessoais, estruturada seguindo os princípios da **Clean Architecture**.

---

# 🚀 Como Rodar o Projeto

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado em sua máquina:

- **Node.js** (v18 ou superior)
- **npm** ou **yarn**
- Banco de dados **MySQL** ativo

---

## 📥 Passo 1: Clonar o Repositório e Instalar Dependências

No terminal, execute:

```bash
git clone https://github.com/JeremiasPiontkoski/frameworks_back_end
cd frameworks_back_end
npm install
```

---

## 🔐 Passo 2: Configurar Variáveis de Ambiente (`.env`)

Renomeie um arquivo chamado `.env.example` na raiz do projeto para `.env` e configure as variáveis de ambiente necessárias:


### Variáveis disponíveis:

| Variável | Descrição |
|---|---|
| `DATABASE_URL` | URL de conexão completa com o banco de dados MySQL |
| `DATABASE_PORT` | Porta utilizada pelo banco de dados |
| `DATABASE_USER` | Usuário de acesso ao banco |
| `DATABASE_PASSWORD` | Senha do usuário do banco |
| `DATABASE_NAME` | Nome do banco de dados utilizado pela aplicação |
| `JWT_KEY` | Chave secreta utilizada para geração e validação dos tokens JWT |

---

## 🗄️ Passo 3: Executar as Migrations do Banco (Prisma)

Para criar e atualizar as tabelas do banco de dados:

```bash
npx prisma migrate dev
```

---

## ▶️ Passo 4: Iniciar a Aplicação

Execute o servidor de desenvolvimento:

```bash
npm run start:dev
```

A API estará disponível em:

```
http://localhost:3000
```

---

# 🧪 Como Executar os Testes

O projeto possui uma suíte de testes automatizados para garantir o funcionamento das regras de negócio e das rotas da aplicação.

---

## 🔹 Testes Unitários (Use Cases)

Os testes unitários validam a lógica interna da aplicação de forma isolada, sem depender do banco de dados.

Execute:

```bash
npm run test
```

---

## 🔹 Testes Funcionais (E2E)

Os testes end-to-end validam o comportamento completo da aplicação, incluindo:

- Rotas HTTP
- Controllers
- Guards
- Banco de dados de testes

Execute:

```bash
npm run test:e2e
```

---