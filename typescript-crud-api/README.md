# TypeScript CRUD API — Node.js, Express & MySQL

A fully typed REST API built with TypeScript, Express, Sequelize, and MySQL.

## Features

- JWT-ready architecture with bcrypt password hashing
- Role-based access (`Admin` / `User`) via TypeScript enum
- MySQL with Sequelize ORM (auto-creates DB & tables)
- Joi request validation + global error handler
- Clean feature-based folder structure

## Prerequisites

- Node.js v18+
- MySQL running locally (default port 3306)
- npm

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure your database

Edit `config.json` in the project root:

```json
{
  "database": {
    "host": "localhost",
    "port": 3306,
    "user": "root",
    "password": "YOUR_MYSQL_PASSWORD",
    "database": "typescript_crud_api"
  },
  "jwtSecret": "change-this-in-production-123!"
}
```

> ⚠️ In production, use environment variables instead of `config.json`.

### 3. Start the development server

```bash
npm run start:dev
```

You should see:
```
✅ Database initialized and models synced
✅ Server running on http://localhost:4000
```

The database and `users` table are created automatically.

---

## API Endpoints

| Method | Endpoint       | Description          |
|--------|---------------|----------------------|
| GET    | /users         | Get all users        |
| GET    | /users/:id     | Get user by ID       |
| POST   | /users         | Create a new user    |
| PUT    | /users/:id     | Update a user        |
| DELETE | /users/:id     | Delete a user        |

---

## Testing with Postman / curl

### Create a User (POST /users)

```http
POST http://localhost:4000/users
Content-Type: application/json

{
  "title": "Mr",
  "firstName": "Jane",
  "lastName": "Smith",
  "email": "jane@example.com",
  "password": "secret123",
  "confirmPassword": "secret123",
  "role": "User"
}
```

Expected: `{ "message": "User created" }`

### Get All Users (GET /users)

```http
GET http://localhost:4000/users
```

Note: `passwordHash` is excluded from responses by default.

### Get User by ID (GET /users/:id)

```http
GET http://localhost:4000/users/1
```

### Update User (PUT /users/:id)

```http
PUT http://localhost:4000/users/1
Content-Type: application/json

{
  "firstName": "Janet",
  "password": "newpassword123",
  "confirmPassword": "newpassword123"
}
```

All fields are optional for updates.

### Delete User (DELETE /users/:id)

```http
DELETE http://localhost:4000/users/1
```

### Validation Error Example

Sending a POST without required fields returns a `400` with details:

```json
{
  "message": "Validation error: email is required, password is required, ..."
}
```

---

## Running Tests

With the server already running in one terminal:

```bash
npm test
```

---

## npm Scripts

| Script          | Description                              |
|----------------|------------------------------------------|
| `npm run start:dev` | Run with auto-reload (development)  |
| `npm run build`     | Compile TypeScript to `dist/`        |
| `npm start`         | Run compiled production build        |
| `npm test`          | Run API test script                  |

---

## Project Structure

```
typescript-crud-api/
├── config.json              # DB credentials (gitignore in production!)
├── tsconfig.json            # TypeScript compiler config
├── package.json
├── src/
│   ├── server.ts            # Entry point
│   ├── _helpers/
│   │   ├── db.ts            # Sequelize setup
│   │   └── role.ts          # Role enum
│   ├── _middleware/
│   │   ├── errorHandler.ts  # Global error handler
│   │   └── validateRequest.ts # Joi validation wrapper
│   └── users/
│       ├── user.model.ts    # Sequelize User model (typed)
│       ├── user.service.ts  # Business logic
│       └── users.controller.ts # Route handlers
└── tests/
    └── users.test.ts        # API test script
```

---

## Common Troubleshooting

| Problem | Likely Cause | Fix |
|---------|-------------|-----|
| "Cannot find module" | Wrong import path | Check `tsconfig.json` paths |
| "Property X does not exist on type" | Missing type | Add interface or use `as Type` |
| API not starting | DB connection failed | Verify MySQL is running + check `config.json` |
| "Cannot find name 'require'" | ESModule mismatch | Ensure `"module": "commonjs"` in tsconfig |

> 💡 Tip: Run `npx tsc --noEmit` to check TypeScript errors without compiling.

---

## Extension Challenges

1. **JWT Authentication** — Add `/auth/login` and `/auth/register` endpoints
2. **Automated Tests** — Use Jest + Supertest
3. **Swagger Docs** — Add `swagger-jsdoc` + `swagger-ui-express`
4. **Pagination** — `GET /users?page=2&limit=10`
5. **Environment Config** — Use `dotenv` + `zod` for typed env variables
