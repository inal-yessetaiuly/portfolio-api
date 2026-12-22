# Assignment 2: Personal Portfolio Management System

**Student:** Inal Yessetaiuly  
**Group:** SE-2508  
**Course:** WEB Technologies 2 (Back End)  
**University:** Astana IT University

## 1. Objective

The purpose of this assignment is to develop a REST API for
managing personal profiles using Node.js and Express.js.

The project demonstrates CRUD operations, MVC architecture,
modular routing, validation middleware, and centralized
error handling.

## 2. Technologies

- JavaScript
- Node.js
- Express.js
- npm
- Postman
- Git and GitHub

## 3. Installation and Running

Install the project dependencies:

```bash
npm install
```

![Installation](screenshots/01-setup.png)

Start the server:

```bash
node app.js
```

The server runs at http://localhost:3000.

![Server](screenshots/02-server.png)

## 4. Project Structure

```text
portfolio-api/
├── controllers/
│   └── profileController.js
├── middleware/
│   └── validateProfile.js
├── models/
│   └── profileModel.js
├── routes/
│   └── profileRoutes.js
├── screenshots/
├── app.js
├── package.json
└── README.md
```

The project separates data management, request handling,
routing, and validation into different modules.

- Model: stores and manages profile data.
- Controller: processes requests and returns responses.
- Routes: define API endpoints.
- Middleware: validates incoming data.
- app.js: configures Express and handles errors.

## 5. API Endpoints

| Method | Endpoint | Description | Success status |
|--------|----------|-------------|----------------|
| GET | /api/profiles | Get all profiles | 200 |
| GET | /api/profiles/:id | Get a profile by ID | 200 |
| POST | /api/profiles | Create a profile | 201 |
| PUT | /api/profiles/:id | Update a profile | 200 |
| DELETE | /api/profiles/:id | Delete a profile | 200 |

## 6. API Testing

### 6.1 Get All Profiles

The GET request returns all existing profiles.

![GET All](screenshots/03-get-all.png)

### 6.2 Get Profile by ID

The GET request retrieves a specific profile using its ID.

![GET by ID](screenshots/04-get-by-id.png)

### 6.3 Create a Profile

The POST request creates a new profile.

Example request body:

```json
{
  "name": "Alex Smith",
  "email": "alex@example.com",
  "title": "Backend Developer",
  "biography": "I develop web applications."
}
```

The server automatically assigns an ID to the new profile.
A successful request returns status 201 Created.

![POST](screenshots/05-post.png)

### 6.4 Update a Profile

The PUT request updates an existing profile by its ID.

![PUT](screenshots/06-put.png)

### 6.5 Delete a Profile

The DELETE request removes a profile from the array.

![DELETE](screenshots/07-delete.png)

### 6.6 Verify Profile Deletion

After deleting the profile, requesting the same ID
returns 404 Not Found.

![Deletion verification](screenshots/07-delete-verification.png)

## 7. Validation Middleware

The validation middleware checks that the required
fields are non-empty strings:

- name
- email
- title
- biography

Invalid input returns 400 Bad Request.

![Validation](screenshots/08-validation.png)

## 8. Centralized Error Handling

The application uses centralized error-handling middleware
to return consistent JSON error responses.

### 400 Bad Request

Returned when the submitted profile data is invalid.

### 404 Profile Not Found

Returned when a requested profile does not exist.

![Profile not found](screenshots/09-profile-not-found.png)

### 404 Route Not Found

Returned when the requested endpoint does not exist.

![Route not found](screenshots/10-route-not-found.png)

### 500 Internal Server Error

A temporary test route was used to verify internal
error handling and was removed after testing.

![Server error](screenshots/11-server-error.png)

## 9. Data Storage

Profile information is stored in a JavaScript array.
Changes are not permanent and are reset when the server
restarts.

## 10. Reflection

During this assignment, I practiced building REST APIs,
organizing an application into separate modules, and
implementing CRUD operations.

I also learned how to validate incoming requests,
handle HTTP errors, and test API endpoints using Postman.

## 11. AI Acknowledgment

ChatGPT was used to explain backend concepts, provide
implementation guidance, assist with debugging, and
help prepare project documentation.