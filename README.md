# Sistema E-commerce

Aplicação full-stack de e-commerce desenvolvida como projeto acadêmico. O sistema reúne uma API REST para clientes, produtos e pedidos e uma interface web responsiva para consumir esses recursos.

## Funcionalidades

- autenticação de cliente;
- cadastro, consulta, edição e exclusão de clientes;
- catálogo e gerenciamento de produtos;
- criação e acompanhamento de pedidos;
- validação de dados e tratamento padronizado de erros;
- carga automática de dados de demonstração no ambiente local.

## Tecnologias

| Camada | Tecnologias |
| --- | --- |
| Frontend | React 18, Vite e React Router |
| Backend | Java 17, Spring Boot 3 e Maven |
| Banco de dados | Oracle Database e Spring Data JPA |

## Estrutura do projeto

```text
sistema-ecommerce/
├── ecommerce-backend/   # API REST em Spring Boot
└── ecommerce-frontend/  # Interface web em React
```

## Como executar

### Pré-requisitos

- Java 17;
- Maven 3.9 ou superior;
- Node.js 20.19 ou superior;
- uma instância Oracle acessível.

### 1. Backend

Configure as credenciais do banco por variáveis de ambiente. No PowerShell:

```powershell
$env:DB_URL = "jdbc:oracle:thin:@servidor:1521:ORCL"
$env:DB_USERNAME = "seu_usuario"
$env:DB_PASSWORD = "sua_senha"
$env:CORS_ALLOWED_ORIGIN = "http://localhost:5173"

cd ecommerce-backend
mvn spring-boot:run
```

No Windows, também é possível executar `ecommerce-backend/rodar-backend-local.cmd`. Caso as credenciais ainda não estejam definidas, o script as solicitará antes de iniciar a aplicação.

A API ficará disponível em `http://localhost:8080/api`.

### 2. Frontend

Em outro terminal:

```bash
cd ecommerce-frontend
npm install
npm run dev
```

A aplicação ficará disponível em `http://localhost:5173`.

Para utilizar outra URL de API, crie `ecommerce-frontend/.env.local`:

```env
VITE_API_URL=http://localhost:8080/api
```

## Dados de demonstração

Na primeira execução, o backend cria um cliente, dois produtos e um pedido de exemplo quando esses registros ainda não existem.

- E-mail: `cliente@ecommerce.com`
- Senha: `123456`

Essas credenciais são destinadas apenas ao desenvolvimento local.

## Principais endpoints

| Método | Endpoint | Descrição |
| --- | --- | --- |
| `POST` | `/api/auth/login` | Autentica um cliente |
| `GET/POST` | `/api/clientes` | Lista ou cadastra clientes |
| `GET/PUT/DELETE` | `/api/clientes/{id}` | Consulta, atualiza ou remove um cliente |
| `GET/POST` | `/api/produtos` | Lista ou cadastra produtos |
| `GET/PUT/DELETE` | `/api/produtos/{id}` | Consulta, atualiza ou remove um produto |
| `GET/POST` | `/api/pedidos` | Lista ou cadastra pedidos |
| `GET/PUT/DELETE` | `/api/pedidos/{id}` | Consulta, atualiza ou remove um pedido |

## Observação de segurança

Este é um projeto acadêmico e ainda não está preparado para produção. Antes de um uso real, recomenda-se implementar hash de senhas, autenticação com tokens, autorização por perfil, testes automatizados e gerenciamento de segredos em um serviço apropriado.
