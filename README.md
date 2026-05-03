# 📍 Tá Aberto - Backend MVP

> O seu radar inteligente para a vida noturna e serviços 24 horas.

[![Node.js](https://img.shields.io/badge/Node.js-22.x-green.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-7.x-2D3748.svg)](https://www.prisma.io/)
[![PostGIS](https://img.shields.io/badge/PostGIS-18.x-336791.svg)](https://postgis.net/)
[![Redis](https://img.shields.io/badge/Redis-Latest-DC382D.svg)](https://redis.io/)

## 📌 Visão Geral do Projeto
Este projeto é o MVP (Minimum Viable Product) de uma plataforma de geolocalização em tempo real focada na "vida noturna". 

O objetivo é resolver o problema de encontrar estabelecimentos abertos durante a madrugada (lanchonetes, farmácias, postos de combustíveis, conveniências). A Prova de Conceito (PoC) está sendo validada na cidade de **Toledo, Paraná**, mapeando a infraestrutura local para atender estudantes e trabalhadores noturnos.

## 🚀 Funcionalidades Atuais
- **Cadastro de Estabelecimentos:** Registro de locais com suporte avançado a dados geográficos (`ST_MakePoint`).
- **Busca por Raio de Proximidade:** Retorna locais abertos próximos à localização do usuário em altíssima performance usando funções espaciais reais (`ST_DWithin`).
- **Cache de Alta Performance:** Integração com Redis para evitar sobrecarga no banco principal em horários de pico.
- **Global Error Handling:** Arquitetura limpa para tratamento centralizado de exceções HTTP.

## 🛠 Stack Tecnológica
- **Linguagem:** Node.js com TypeScript
- **Framework:** Express (com Arquitetura Modular em Controllers/Services)
- **Banco de Dados:** PostgreSQL com a extensão espacial **PostGIS**
- **ORM:** Prisma v7 (Utilizando o Driver Adapter nativo `@prisma/adapter-pg`)
- **Cache:** Redis via `ioredis`
- **Infraestrutura Local:** Docker & Docker Compose

## ⚙️ Como rodar o projeto localmente

### 1. Pré-requisitos
- Node.js instalado (Recomendado v22+)
- Docker e Docker Compose instalados

### 2. Passos para Execução

Clone o repositório:
```bash
git clone git@github.com:CarlosAbritta/taaberto.git
cd taaberto
```

Instale as dependências:
```bash
npm install
```

Suba a infraestrutura pesada (Bancos de dados):
```bash
sudo docker compose up -d
```

Configure as variáveis de ambiente criando o arquivo `.env` na raiz:
```env
DB_USER=postgres
DB_PASS=azibutebritania
DB_NAME=taaberto
DATABASE_URL="postgresql://postgres:azibutebritania@localhost:5435/taaberto?schema=public"
```

Crie o banco e aplique as tipagens espaciais:
```bash
npx prisma migrate dev
```

Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

A API estará respondendo em `http://localhost:3000`.

## 🌐 Endpoints Principais

- `GET /establishments` - Lista todos os estabelecimentos
- `POST /establishments` - Cadastra um novo estabelecimento
- `GET /establishments/nearby?latitude=-24.72&longitude=-53.74&radiusInMeters=5000` - Busca estabelecimentos num raio X com cache via Redis ativo.

---
*Construído com dedicação e boas práticas de Engenharia de Software.*
