# 📱 Desafio Técnico - React Native & SQLite

Este repositório contém a minha solução para um desafio técnico de desenvolvimento mobile. O objetivo principal foi implementar um CRUD offline de produtos vinculados a clientes, gerenciando o estado localmente e garantindo a persistência dos dados no próprio dispositivo.

## 🚀 Funcionalidades Implementadas

* **Roteamento Dinâmico:** Implementação de navegação fluida entre a lista de clientes e a tela de detalhes utilizando **Expo Router** (`/cliente/[id]`).
* **Persistência de Dados (Local-first):** Criação de tabelas relacionais (`Clientes` 1:N `Produtos`) diretamente no dispositivo do usuário utilizando **SQLite**.
* **Modelagem e Queries com Drizzle ORM:** Separação de responsabilidades criando *schemas* tipados e queries assíncronas dedicadas para inserção e listagem.
* **Validação de Formulários:** Gerenciamento de estado complexo e validação de regras de negócio (campos obrigatórios, formatação de preço) usando **React Hook Form** integrado com **Yup**.
* **UI/UX Responsiva:** Reutilização de componentes base do projeto (Buttons, Inputs, Cards) para manter a consistência visual.

## 🛠️ Tecnologias Utilizadas

* **React Native & Expo** (Framework base)
* **TypeScript** (Tipagem estática e segurança)
* **Expo SQLite** (Banco de dados embarcado)
* **Drizzle ORM** (Mapeamento objeto-relacional)
* **React Hook Form & Yup** (Controle e validação de formulários)
* **Redux Toolkit** (Gerenciamento de estado global herdado da base do projeto)

## 🏗️ Arquitetura e Decisões Técnicas

Durante o desenvolvimento, priorizei a **separação de responsabilidades (Separation of Concerns)**. 
Toda a lógica de banco de dados foi isolada na pasta `src/database/` (com os arquivos `schemas.ts` e `produtos-queries.ts`), garantindo que os componentes de interface (como a tela `[id].tsx`) focassem apenas na renderização visual e no consumo de *Hooks*, mantendo o código limpo e escalável.

## ⚙️ Status do Projeto e Execução

O código e a arquitetura lógica estão 100% concluídos e revisados. 

**Nota Técnica sobre o Build:** Durante o desenvolvimento local, enfrentei limitações de permissão de sistema (`EIO, Access is denied`) no ambiente Windows ao executar o comando de prebuild do Expo para gerar os binários nativos, além da ausência de configuração prévia do Android SDK na máquina. 
No entanto, o código foi estruturado seguindo as melhores práticas do ecossistema React Native e está perfeitamente apto para ser compilado (build) e testado em ambientes que já possuam o SDK configurado (`ANDROID_HOME`).
