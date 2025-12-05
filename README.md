# ToDo API with Profile API and Auth using JWT

This project is a simple ToDo API with a Profile API and authentication using JWT. It is built with NestJS and uses Prisma as the ORM.

## Setup Instructions

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/albatross_project.git
    cd albatross_project
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Set up the database:**
    This project uses a local SQLite database. The database file will be created automatically when you run the migrations.
    Run the following command to create the database and run the migrations:
    ```bash
    npx prisma migrate dev --name init
    ```
4.  **Start the application:**
    ```bash
    npm run start:dev
    ```
The application will be running at `http://localhost:3000`.

## API Endpoints

The API documentation is available at `http://localhost:3000/api`.

### Auth

-   **Register:** `POST /auth/register`
    -   **Body:**
        ```json
        {
          "name": "John Doe",
          "email": "john@example.com",
          "password": "secret123"
        }
        ```
-   **Login:** `POST /auth/login`
    -   **Body:**
        ```json
        {
          "email": "john@example.com",
          "password": "secret123"
        }
        ```
-   **Profile:** `GET /auth/profile`
    -   **Headers:** `Authorization: Bearer <token>`

### Todos

-   **Create Todo:** `POST /todos`
    -   **Headers:** `Authorization: Bearer <token>`
    -   **Body:**
        ```json
        {
          "title": "Buy groceries",
          "file": "base64-encoded-file"
        }
        ```
-   **Get All Todos:** `GET /todos`
    -   **Headers:** `Authorization: Bearer <token>`
    -   **Query Parameters:**
        -   `completed` (optional): `true` or `false`
-   **Get Todo by ID:** `GET /todos/:id`
    -   **Headers:** `Authorization: Bearer <token>`
-   **Update Todo:** `PATCH /todos/:id`
    -   **Headers:** `Authorization: Bearer <token>`
    -   **Body:**
        ```json
        {
          "isCompleted": true
        }
        ```
-   **Delete Todo:** `DELETE /todos/:id`
    -   **Headers:** `Authorization: Bearer <token>`

### Uploads

-   **Get File:** `GET /uploads/:filename`
    -   This endpoint is used to serve the uploaded files.