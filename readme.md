# Mini CMS System

A full-stack Mini CMS (Content Management System) built with **Python (Django) + Next.js**.
This system allows admin users to manage articles and public users to browse and interact with content.

---

## Tech Stack

### Frontend

* Next.js (App Router)
* TypeScript
* Tailwind CSS
* Axios

### Backend

* Python (Django)
* Django REST Framework
* JWT Authentication (Cookie-based)

### Database

* PostgreSQL

### Infrastructure

* Docker + Docker Compose


# Features

### Authentication

* Admin login
* Protected admin routes
* Cookie-based JWT authentication
* Logout clears authentication cookie

### Admin (Back Office)

* View all articles
* Create article
* Edit article
* Delete article
* Draft / Published status

### Public

* View published articles
* View article detail
* Like article
* View count increases when opening article



## Test Account

```
Username: admin
Password: admin1234
```



## Project Structure

```
project-root/
│
├── backend/        # Django backend
├── frontend/       # Next.js frontend
├── docker-compose.yml
└── README.md
```

# How to Run (Docker)

## 1. Clone repository

```bash
git clone <https://github.com/ittsty/miniCMS.git>
cd project-root
```

## 2. Start all services

```bash
docker compose up --build
```

## 3. Access the application

* Frontend: http://localhost:3000
* Backend: http://localhost:8000

## Backend Setup (Without Docker)

```bash
cd backend

pip install -r requirements.txt
python manage.py migrate
python manage.py seed_data
python manage.py runserver
```

## Frontend Setup (Without Docker)

```bash
cd frontend

npm install
npm run dev
```
# Main Routes

## Public

* `/` → list published articles
* `/articles/[id]` → article detail

## Admin

* `/login`
* `/admin/articles`

## Authentication Flow

1. User logs in via `/login`
2. Backend sets JWT in **httpOnly cookie**
3. Frontend uses cookie automatically (withCredentials)
4. `/auth/me` is used to verify authentication
5. `/auth/logout` clears cookie

## Seed Data

The project includes seed data:

* Sample articles (published + draft)
* Admin account

Run:

```bash
python manage.py seed_data
```



## Environment Variables

Example `.env`:

```
DB_NAME=mini_cms
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=db
DB_PORT=5432

SECRET_KEY=django-insecure-change-me
DEBUG=True
ALLOWED_HOSTS=*

CORS_ALLOWED_ORIGINS=http://localhost:3000
JWT_COOKIE_NAME=access_token

NEXT_PUBLIC_API_URL=http://localhost:8000/api
```
## API Endpoint

[API Documentation](https://3cqaglglp3.apidog.io)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/articles/` |Get All publish article | No |
| GET | `/api/articles/{id}/` | Get selected article | No |
| POST | `/api/articles/{id}/like/` | Like article | No |
| POST | `/api/auth/login/` | Login for admin | No |
| GET | `/api/auth/me/` | get user information | Yes |
| POST | `/api/auth/logout/` | logout | Yes |
| GET | `/api/admin/articles/` | Get all article  | Yes |
| POST | `/api/admin/articles/` | Create article  | Yes |
| PUT | `/api/admin/articles/{id}/` | Edit article | Yes |
| DELETE | `/api/admin/articles/{id}/` | Delete article  | Yes |


# Notes

* Axios is configured with `withCredentials`
* CORS is enabled for frontend origin
* Authentication is handled via cookies (not localStorage)
* Admin routes are protected both frontend + backend
