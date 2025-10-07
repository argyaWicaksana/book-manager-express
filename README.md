# REST API Book Manager
## Yang Dibutuhkan
- Node.js v20+
- NPM
- MySQL 8+
## Cara Menjalankan
```bash
$ npm i
```
Lalu buat sebuah Database dan setup env. contoh env ada di file .env.example
```bash
$ cp .env.example .env
```
Jalankan command dibawah untuk pembuatan tabel
```bash
$ npm run sync-db
```
Lalu jalankan program
```bash
$ npm start
```

## API Docs
Koleksi Postman ada di `docs/`

## Struktur Folder
```
├─ .env                         # Environment variables
├─ .env.example                 # Example for environment variables
├─ docs/
├─ src/
│  ├─ app.js                    # Init Express, basic middleware, mount routes, DB connection check
│  ├─ server.js                 # Server entry (listen on PORT)
│  ├─ config/
│  │  ├─ config.js              # call environment vars from .env
│  ├─ controllers/              # Request/response handler
│  ├─ helpers/                  # Utilities (response)
│  ├─ middlewares/              # Auth, validation, error handler middleware
│  ├─ models/                   # Sequelize models (User, Category, Product)
│  ├─ repositories/             # Data access layer
│  ├─ routes/                   # Express routes (prefix /api)
│  ├─ services/                 # Business logic 
│  ├─ validations/              # Request validation (Zod)
└─ package.json                 # Script dan dependency
```

## Tools & Libraries
- Runtime & language: Node.js, JavaScript
- Framework & core: Express (HTTP server & routing)
- Database & ORM: Sequelize (MySQL), mysql2 (driver)
- Security & utils: dotenv, bcrypt, jsonwebtoken (JWT), zod (request schema validation)