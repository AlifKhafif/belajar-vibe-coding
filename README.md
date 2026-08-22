# Belajar Vibe Coding - ElysiaJS + Drizzle ORM + MySQL with Bun

A high-performance backend API boilerplate built using [Bun](https://bun.com), [ElysiaJS](https://elysiajs.com), [Drizzle ORM](https://orm.drizzle.team), and [MySQL](https://www.mysql.com).

## 🚀 Features

- **Runtime**: Bun (Fast TypeScript & JavaScript runtime)
- **Web Framework**: ElysiaJS
- **Database & ORM**: MySQL with Drizzle ORM
- **Migrations & Studio**: Drizzle Kit
- **Type Safety**: End-to-end type safety with TypeScript & Elysia Schema Validation

## 📦 Getting Started

### 1. Install Dependencies

```bash
bun install
```

### 2. Environment Configuration

Copy the example environment file and configure your database connection string:

```bash
cp .env.example .env
```

Edit `.env`:
```env
PORT=3000
DATABASE_URL="mysql://root:password@localhost:3306/belajar_vibe_coding"
```

### 3. Database Migrations

- **Push schema directly to MySQL database:**
  ```bash
  bun run db:push
  ```
- **Generate SQL migration files:**
  ```bash
  bun run db:generate
  ```
- **Launch Drizzle Studio GUI:**
  ```bash
  bun run db:studio
  ```

### 4. Running the Application

- **Development mode (with hot reload):**
  ```bash
  bun run dev
  ```
- **Production mode:**
  ```bash
  bun run start
  ```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | Health check endpoint |
| `GET` | `/users` | Get all users from MySQL |
| `POST` | `/users` | Create a new user (`{ "name": "...", "email": "..." }`) |
