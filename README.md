# 📍 Tá Aberto - Backend (API V2)

> O seu radar inteligente para a vida noturna e serviços 24 horas.

[![Node.js](https://img.shields.io/badge/Node.js-22.x-green.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-7.x-2D3748.svg)](https://www.prisma.io/)
[![PostGIS](https://img.shields.io/badge/PostGIS-18.x-336791.svg)](https://postgis.net/)
[![Redis](https://img.shields.io/badge/Redis-Latest-DC382D.svg)](https://redis.io/)
[![Argon2](https://img.shields.io/badge/Security-Argon2-black.svg)](https://github.com/ranisalt/node-argon2)
[![JWT](https://img.shields.io/badge/Auth-JWT-magenta.svg)](https://jwt.io/)

## 📌 Visão Geral do Projeto
Este projeto é uma plataforma de geolocalização em tempo real focada na "vida noturna". O sistema utiliza um motor de busca espacial de alta performance combinado com inteligência temporal para entregar apenas os estabelecimentos que estão fisicamente abertos no momento exato da busca.

## 🚀 Arquitetura e Tecnologias (V2)

A V2 introduziu uma arquitetura robusta de Gestão e Segurança:

- **Segurança Padrão Ouro:** Senhas criptografadas com `Argon2` (resistente a ataques GPU/ASIC).
- **Autenticação:** Sistema de Login via `JSON Web Tokens (JWT)`.
- **Motor do Tempo (SQL Puro):** A API calcula dinamicamente se um estabelecimento de vida noturna está aberto cruzando o horário do servidor (timezone local) com o horário de fechamento, resolvendo nativamente o "Problema da Madrugada" (locais que abrem em um dia e fecham no outro).
- **Moderação de Conteúdo:** O administrador precisa aprovar locais cadastrados pela comunidade antes que eles apareçam no radar.
- **Relacionamento em Cascata:** Deleção segura de estabelecimentos limpando todo o histórico de horários (`onDelete: Cascade`).
- **Cache-Aside (Redis):** Buscas repetidas num mesmo raio geográfico não tocam no banco de dados durante 60 segundos.

## 📦 Variáveis de Ambiente (.env)

Crie um arquivo `.env` na raiz:

```env
DB_USER=postgres
DB_PASS=sua_senha_segura
DB_NAME=taaberto
DATABASE_URL="postgresql://${DB_USER}:${DB_PASS}@localhost:5435/${DB_NAME}?schema=public"

# Chave secreta para assinatura dos tokens JWT
JWT_SECRET=super_secret_key_change_in_production
```

## 🛠️ Como Rodar

1. **Suba a infraestrutura (PostGIS + Redis):**
   ```bash
   sudo docker compose up -d
   ```
2. **Instale as dependências:**
   ```bash
   npm install
   ```
3. **Crie as tabelas no banco de dados:**
   ```bash
   npx prisma migrate dev
   ```
4. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

A API estará rodando em `http://localhost:3000`.

## 🌐 Endpoints Principais

- `POST /users/register`: Cria uma conta de usuário.
- `POST /users/login`: Retorna o token JWT.
- `POST /establishments`: (Auth Required) Cadastra um local (Entra como `PENDING`).
- `PATCH /establishments/:id/approve`: (Admin Required) Aprova um local.
- `POST /establishments/:id/operating-hours`: (Auth Required) Cadastra um horário para um dia específico.
- `DELETE /establishments/:id`: (Auth Required) Deleta o local em cascata.
- `GET /establishments/nearby?latitude=X&longitude=Y&radiusInMeters=Z`: Retorna os locais aprovados, abertos no exato momento, cacheados no Redis.

---
*Construído com arquitetura de alta performance.*
