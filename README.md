# Wanderlust Backend

A RESTful backend API for **Wanderlust**, a travel booking platform built with **Node.js, Express, MongoDB, and JWT authentication**.

The API is responsible for managing travel destinations and user bookings while providing protected endpoints for authenticated users.

## 🌍 Live API

**Production Server:** https://wanderlust-server-pied.vercel.app/

**Frontend:** https://wanderlust-psi-two.vercel.app/

---

## 📖 About the Project

The Wanderlust Backend is an Express.js REST API that powers the Wanderlust travel booking application.

It provides APIs for:

* Creating and managing travel destinations
* Retrieving available destinations
* Retrieving featured destinations
* Creating travel bookings
* Retrieving user bookings
* Cancelling bookings
* JWT-based authentication for protected endpoints
* MongoDB data persistence
* Vercel deployment

The backend is designed to work with the Wanderlust Next.js frontend.

---

## ✨ Features

### 🗺️ Destination Management

The API supports complete CRUD operations for travel destinations.

* Create a destination
* Retrieve all destinations
* Retrieve a single destination
* Update a destination
* Delete a destination
* Retrieve featured destinations

### 🧳 Booking Management

Authenticated users can:

* Create bookings
* Retrieve their bookings
* Cancel bookings

### 🔐 JWT Authentication

Protected endpoints require a valid JWT access token.

The backend:

1. Reads the `Authorization` header.
2. Extracts the bearer token.
3. Retrieves the JWKS endpoint from the frontend.
4. Verifies the JWT signature.
5. Allows the request to continue when the token is valid.
6. Returns `401 Unauthorized` when authentication fails.

### 🗄️ MongoDB

MongoDB is used as the primary database.

The application uses two collections:

```text
wanderlust
├── destinations
└── bookings
```

---

## 🛠️ Technology Stack

| Technology             | Purpose                   |
| ---------------------- | ------------------------- |
| Node.js                | JavaScript runtime        |
| Express 5              | REST API framework        |
| MongoDB                | Database                  |
| MongoDB Node.js Driver | MongoDB communication     |
| jose-cjs               | JWT verification          |
| CORS                   | Cross-origin requests     |
| dotenv                 | Environment configuration |
| Nodemon                | Development server        |
| Vercel                 | Production deployment     |

---

## 🏗️ Architecture

The application follows a simple REST API architecture:

```text
                    ┌──────────────────────┐
                    │   Next.js Frontend   │
                    │   Wanderlust Web App │
                    └──────────┬───────────┘
                               │
                               │ HTTP Requests
                               │
                               ▼
                    ┌──────────────────────┐
                    │   Express Backend    │
                    │      REST API        │
                    └──────────┬───────────┘
                               │
                 ┌─────────────┴─────────────┐
                 │                           │
                 ▼                           ▼
        ┌─────────────────┐         ┌─────────────────┐
        │  JWT / JWKS     │         │    MongoDB      │
        │ Authentication  │         │   Database      │
        └─────────────────┘         └─────────────────┘
```

---

## 📁 Project Structure

The backend is intentionally lightweight and currently contains most of its application logic in `index.js`.

```text
Wanderlust-server/
│
├── index.js
├── package.json
├── package-lock.json
├── vercel.json
├── .gitignore
└── .env
```

### Important Files

#### `index.js`

Contains:

* Express application
* Middleware configuration
* MongoDB connection
* JWT authentication middleware
* Destination routes
* Booking routes
* Featured destination route
* Server startup

#### `package.json`

Contains project metadata, scripts, and dependencies.

#### `vercel.json`

Contains Vercel deployment and routing configuration.

#### `.env`

Contains environment-specific configuration.

> `.env` should never be committed to Git.

---

# 🚀 Getting Started

## Prerequisites

Make sure you have the following installed:

* Node.js
* npm
* MongoDB Atlas account or MongoDB server
* Git

---

## 📦 Installation

Clone the repository:

```bash
git clone <YOUR_BACKEND_REPOSITORY_URL>
```

Navigate to the project:

```bash
cd Wanderlust-server
```

Install dependencies:

```bash
npm install
```

---

## 🔐 Environment Variables

Create a `.env` file in the project root.

Example:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
CLIENT_URI=http://localhost:3000
```

### Environment Variables

| Variable      | Description                               | Example                 |
| ------------- | ----------------------------------------- | ----------------------- |
| `MONGODB_URI` | MongoDB connection string                 | `mongodb+srv://...`     |
| `PORT`        | Local server port                         | `5000`                  |
| `CLIENT_URI`  | Frontend URL used for authentication/JWKS | `http://localhost:3000` |

For production, `CLIENT_URI` should point to the deployed frontend:

```env
CLIENT_URI=https://wanderlust-psi-two.vercel.app
```

> Do not commit your MongoDB connection string or other secrets to GitHub.

---

# 🗄️ Database

The backend connects to MongoDB using the official MongoDB Node.js driver.

The database used by the application is:

```text
wanderlust
```

It contains two primary collections.

### Destinations

```text
destinations
```

Destination documents contain the information submitted by the frontend, such as:

* Destination name
* Country
* Description
* Price
* Rating
* Duration
* Image
* Highlights
* Other package information

The current implementation stores the submitted request body directly in MongoDB.

### Bookings

```text
bookings
```

Booking documents contain booking-related information submitted by the frontend, including the associated user and destination information.

---

# 🔌 API Documentation

Production base URL:

```text
https://wanderlust-server-pied.vercel.app
```

Local development base URL:

```text
http://localhost:5000
```

---

# 🗺️ Destination Endpoints

## Get All Destinations

```http
GET /destinations
```

### Authentication

Not required.

### Response

Returns all destination documents.

Example:

```json
[
  {
    "_id": "64f...",
    "name": "Cox's Bazar",
    "country": "Bangladesh",
    "price": 12000,
    "rating": 4.8
  }
]
```

---

## Get a Single Destination

```http
GET /destinations/:id
```

### Authentication

Not required.

### Example

```http
GET /destinations/64f123456789
```

Returns the destination associated with the MongoDB ObjectId.

---

## Create a Destination

```http
POST /destinations
```

### Authentication

Required.

### Headers

```http
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

### Example Request

```json
{
  "name": "Cox's Bazar",
  "country": "Bangladesh",
  "price": 12000,
  "rating": 4.8,
  "duration": "3 Days 2 Nights"
}
```

The current implementation stores the request body as a new destination document.

---

## Update a Destination

```http
PATCH /destinations/:id
```

### Authentication

Required.

### Headers

```http
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

### Example

```http
PATCH /destinations/64f123456789
```

The supplied fields are applied using MongoDB's `$set` operation.

---

## Delete a Destination

```http
DELETE /destinations/:id
```

### Authentication

Required.

### Headers

```http
Authorization: Bearer <JWT_TOKEN>
```

Deletes the destination associated with the specified MongoDB ObjectId.

---

## Get Featured Destinations

```http
GET /featured
```

### Authentication

Not required.

Returns the first four destinations returned by MongoDB.

> **Current implementation:** "Featured" currently means the first four database records. There is not yet a dedicated `featured` field or sorting strategy.

---

# 🧳 Booking Endpoints

## Create Booking

```http
POST /bookings
```

### Authentication

Required.

### Headers

```http
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

### Example

```json
{
  "userID": "user123",
  "destinationID": "64f123456789",
  "date": "2026-09-15"
}
```

The backend stores the submitted booking information in the `bookings` collection.

---

## Get User Bookings

```http
GET /bookings/:userId
```

### Authentication

Required.

### Example

```http
GET /bookings/user123
```

Returns bookings where:

```text
userID === :userId
```

> **Security consideration:** The current implementation trusts the `userId` provided in the URL. Production authorization should verify that the authenticated JWT user matches the requested user ID.

---

## Delete Booking

```http
DELETE /bookings/:bookingId
```

### Authentication

Required.

### Example

```http
DELETE /bookings/64f123456789
```

Deletes the booking associated with the provided MongoDB ObjectId.

> **Security consideration:** The backend should verify that the authenticated user owns the booking before allowing deletion.

---

# 🔐 Authentication

Protected routes use JWT authentication.

The backend expects:

```http
Authorization: Bearer <JWT_TOKEN>
```

The authentication middleware verifies the token using the frontend's JWKS endpoint:

```text
/api/auth/jwks
```

The JWKS URL is constructed from:

```env
CLIENT_URI
```

For production:

```env
CLIENT_URI=https://wanderlust-psi-two.vercel.app
```

Therefore, the backend uses:

```text
https://wanderlust-psi-two.vercel.app/api/auth/jwks
```

to obtain the public keys needed to verify JWT signatures.

---

# 🔒 Authentication vs Authorization

The current backend verifies that a JWT is valid, but authentication alone does not establish resource ownership.

For example, a valid authenticated user could potentially request:

```http
GET /bookings/<another-user-id>
```

The backend should eventually extract the user identity from the verified JWT and compare it against the requested resource.

Similarly, destination mutation endpoints should verify that the authenticated user has permission to:

* Create destinations
* Edit destinations
* Delete destinations

Authorization should always be enforced by the backend rather than relying on frontend UI restrictions.

---

# 🌐 CORS

The current application uses:

```javascript
app.use(cors());
```

This allows requests from any origin.

This is convenient during development but is broader than necessary for production.

A production configuration should restrict requests to trusted frontend origins, for example:

```javascript
app.use(
  cors({
    origin: [
      "https://wanderlust-psi-two.vercel.app",
      "http://localhost:3000"
    ],
    credentials: true
  })
);
```

The exact CORS configuration should match the authentication and API requirements of the frontend.

---

# ▶️ Running Locally

Start the development server with:

```bash
npm run dev
```

The backend should become available at:

```text
http://localhost:5000
```

depending on the configured `PORT`.

---

# 🏭 Production

The backend is deployed using Vercel.

Production server:

```text
https://wanderlust-server-pied.vercel.app/
```

The frontend communicates with this API using:

```env
SERVER_URL=https://wanderlust-server-pied.vercel.app
```

---

# ☁️ Vercel Deployment

Install the Vercel CLI if necessary:

```bash
npm install -g vercel
```

Login:

```bash
vercel login
```

From the backend project directory:

```bash
vercel
```

For a production deployment:

```bash
vercel --prod
```

Before deployment, make sure the required environment variables are configured in Vercel.

---

# ⚙️ Vercel Configuration

The project uses `vercel.json` to configure deployment.

The backend uses Vercel's Node.js runtime:

```text
@vercel/node
```

All supported HTTP requests are routed to the Express application.

When modifying the deployment configuration, verify that the Express application is compatible with Vercel's serverless execution model.

---

# 🩺 Health Check

The root endpoint provides a basic health response:

```http
GET /
```

Production:

```text
https://wanderlust-server-pied.vercel.app/
```

This can be used to quickly verify that the server is reachable.

---

# 🧪 Testing

Currently, the project does not contain automated tests.

The current test command intentionally reports that no tests are configured.

Recommended future testing areas include:

### Authentication

* [ ] Reject requests without tokens
* [ ] Reject invalid tokens
* [ ] Accept valid tokens
* [ ] Verify JWT claims

### Destinations

* [ ] Create destination
* [ ] Retrieve destinations
* [ ] Retrieve destination by ID
* [ ] Update destination
* [ ] Delete destination
* [ ] Reject invalid destination IDs
* [ ] Verify destination ownership

### Bookings

* [ ] Create booking
* [ ] Retrieve user bookings
* [ ] Reject access to another user's bookings
* [ ] Delete booking
* [ ] Prevent deletion of another user's booking

### Database

* [ ] Handle connection failures
* [ ] Handle invalid MongoDB IDs
* [ ] Handle unavailable database
* [ ] Handle malformed request data

---

# ⚠️ Current Limitations

The current backend is a functional prototype and has several areas that should be improved before production use.

## 1. Request Validation

Destination and booking request bodies are currently accepted without schema validation.

A validation library such as Zod, Joi, or express-validator could be introduced.

---

## 2. Authorization

JWT verification currently confirms token validity but does not fully enforce ownership.

The backend should use the authenticated user's identity to authorize operations.

---

## 3. Booking Ownership

The following endpoints should verify ownership:

```text
GET /bookings/:userId
DELETE /bookings/:bookingId
```

Users should only be able to access or modify their own bookings.

---

## 4. Destination Authorization

The following operations should eventually use role-based or ownership authorization:

```text
POST /destinations
PATCH /destinations/:id
DELETE /destinations/:id
```

---

## 5. Error Handling

The API would benefit from centralized error handling for:

* Invalid MongoDB IDs
* Database errors
* Invalid request bodies
* Authentication failures
* Missing resources
* Unexpected server errors

A consistent JSON response format would also improve frontend error handling.

Example:

```json
{
  "success": false,
  "message": "Destination not found"
}
```

---

## 6. CORS Restrictions

The current configuration allows all origins.

Production deployments should restrict CORS to trusted origins.

---

## 7. Logging

JWT payloads and other request-related information should not be unnecessarily logged.

Production logs should avoid exposing:

* Authentication information
* Personal user information
* Tokens
* Sensitive request data

---

## 8. Environment Security

Make sure `.env` is included in `.gitignore`:

```gitignore
.env
.env.local
.env.*.local
.vercel
node_modules
```

Never commit:

```text
MONGODB_URI
JWT secrets
OAuth credentials
Other private credentials
```

---

# 🔮 Future Improvements

Potential improvements include:

* Request schema validation
* Role-based authorization
* Destination ownership
* Booking ownership
* Centralized error middleware
* API response standardization
* Rate limiting
* CORS restrictions
* Automated testing
* API documentation with Swagger/OpenAPI
* Pagination
* Destination filtering
* Destination sorting
* Search functionality
* Dedicated featured destination field
* Database indexes
* Shared JWKS resolver
* Improved logging and monitoring
* Better Vercel serverless architecture
* API versioning

---

# 🔄 Recommended API Response Format

As the project grows, a consistent API response structure would make frontend integration easier.

### Success

```json
{
  "success": true,
  "data": {}
}
```

### Error

```json
{
  "success": false,
  "message": "Something went wrong"
}
```

This makes it easier for the Next.js frontend to handle API responses consistently.

---

# 🤝 Frontend Integration

The Wanderlust frontend is built with Next.js and communicates with this backend through REST APIs.

Frontend:

```text
https://wanderlust-psi-two.vercel.app/
```

Backend:

```text
https://wanderlust-server-pied.vercel.app/
```

The frontend should configure:

```env
SERVER_URL=https://wanderlust-server-pied.vercel.app
```

Protected API requests include the JWT in the `Authorization` header.

---

# 📋 Deployment Checklist

Before deploying changes to production:

* [ ] `.env` is excluded from Git
* [ ] MongoDB connection string is configured
* [ ] `CLIENT_URI` points to the production frontend
* [ ] CORS is configured correctly
* [ ] JWT verification works
* [ ] Destination endpoints work
* [ ] Booking endpoints work
* [ ] Booking ownership is enforced
* [ ] Destination authorization is enforced
* [ ] Invalid IDs are handled
* [ ] Database errors are handled
* [ ] Sensitive logging is removed
* [ ] Automated tests pass
* [ ] Production deployment succeeds

---

# 👨‍💻 Author

**Asir Mahmud**

Computer Science & Engineering Student
International Islamic University Chittagong

GitHub:

https://github.com/asirmahmud2

---

# 📄 License

This project is currently intended for educational and portfolio purposes.

Add an appropriate open-source license if the project is intended for public redistribution.

---

## ⭐ Project Summary

Wanderlust Backend provides the REST API layer for the Wanderlust travel booking platform.

It combines:

* **Express.js** for HTTP routing
* **MongoDB** for persistent data
* **JWT/JWKS** for authentication
* **CORS** for frontend communication
* **Vercel** for deployment

The backend currently provides the core destination and booking functionality required by the Wanderlust frontend. Future improvements should focus primarily on **authorization, request validation, error handling, testing, and production security**.
