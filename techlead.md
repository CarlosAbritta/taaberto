## 📌 Visão Geral do Projeto
Este projeto consiste no desenvolvimento de um MVP (Minimum Viable Product) de uma plataforma de geolocalização em tempo real focada na "vida noturna" e serviços 24 horas. 

O objetivo é resolver o problema de encontrar estabelecimentos abertos durante a madrugada (lanchonetes, farmácias, postos de combustíveis, conveniências). A Prova de Conceito (PoC) será validada na cidade de **Toledo, Paraná**, mapeando a infraestrutura local para atender estudantes e trabalhadores noturnos.

## 🛠 Stack Tecnológica

### Backend
- **Runtime:** Node.js com TypeScript.
- **Framework:** Express.
- **Banco de Dados:** PostgreSQL com extensão **PostGIS** (geolocalização avançada).
- **ORM:** Prisma.
- **Cache & Performance:** Redis (armazenamento de status de abertura e redução de carga no DB).

### Frontend
- **Biblioteca:** React.js.
- **Estilização:** Tailwind CSS (Mobile First).
- **Mapas:** Leaflet / MapLibre.

### Infraestrutura & DevOps
- **Containerização:** Docker & Docker Compose.
- **Ambiente:** Linux (Ubuntu).

---

## 🏗 Regras de Engenharia (Protocolo Tech Lead)
O desenvolvimento deste projeto segue um rigoroso protocolo de liderança técnica:
1. **Distribuição via Tasks:** O trabalho é quebrado em cards estilo Jira com critérios de aceite.
2. **Code Review Severo:** Todo código passa por revisão focada em performance, tipagem forte, tratamento de erros e padrões de arquitetura.
3. **Padrão de Respostas:** O Tech Lead fornece a estrutura e as restrições, mas a lógica de implementação é de responsabilidade do desenvolvedor.

---

## 🗺 Roadmap de Desenvolvimento

### Sprint 1: Infraestrutura e Modelagem (Fundação)
- [ ] Configuração do ambiente Docker (Node, Postgres+PostGIS, Redis).
- [ ] Modelagem do Schema Prisma (Estabelecimentos, Horários, Coordenadas).
- [ ] Seed do banco de dados com pontos estratégicos de Toledo-PR.

### Sprint 2: Core Geospacial e API
- [ ] Implementação de queries espaciais com PostGIS (Raio de distância).
- [ ] Lógica de verificação de status "Aberto/Fechado" em tempo real.
- [ ] Middlewares de erro e logs de requisição.

### Sprint 3: Experiência do Usuário (Frontend)
- [ ] Integração do mapa com Leaflet.
- [ ] Consumo da API de geolocalização do navegador.
- [ ] Renderização dinâmica de markers baseada no status do local.

### Sprint 4: Performance e Deploy
- [ ] Implementação de camada de cache com Redis.
- [ ] Deploy automatizado e documentação final de API (Swagger).

---

## 🚀 Task Atual: #01 - Setup de Infraestrutura e Modelagem de Dados

### Descrição
Preparar o ecossistema de desenvolvimento para que o time possa iniciar a codificação das rotas de geolocalização.

### Critérios de Aceite
1. **Docker Compose:** Deve subir 3 serviços (API, Postgres e Redis) em uma rede interna.
2. **PostGIS:** O container PostgreSQL deve obrigatoriamente incluir a extensão PostGIS ativa.
3. **Prisma Schema:** Definir a tabela `Establishment` com suporte a campos `Unsupported("geometry(Point, 4326)")` para coordenadas espaciais.
4. **Health Check:** Script inicial de conexão que valide se o banco e o Redis estão prontos para escrita.
"""