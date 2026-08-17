# ExpressJS

## Today's Progress

Today I worked on integrating PostgreSQL with my Express.js application and learned how controllers and environment variables fit into the backend architecture.

### Completed

- Created and integrated controllers with routes.
- Implemented MVC / 3-Tier architecture concepts.
- Created a `.env` file for database configuration.
- Connected Express.js to PostgreSQL using the `pg` package.
- Created a PostgreSQL `users` table.
- Implemented CRUD operations for users.

### CRUD Endpoints

| Method | Endpoint | Operation |
|--------|----------|-----------|
| POST | `/users` | Create user |
| GET | `/users` | Get all users |
| GET | `/users/:id` | Get user by ID |
| PATCH | `/users/:id` | Update user |
| DELETE | `/users/:id` | Delete user |

### Request Flow

```text
Client
   ↓
app.js
   ↓
Router
   ↓
Route
   ↓
Controller
   ↓
PostgreSQL
   ↓
Response
