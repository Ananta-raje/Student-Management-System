# Student Management System

A Full Stack Web Application developed using Java, Spring Boot, MySQL, HTML, CSS, and JavaScript to manage student records efficiently.

## Project Overview

The Student Management System is a web-based application that allows users to manage student information through a simple and user-friendly interface.

The application uses Spring Boot REST APIs for backend operations, Spring Data JPA and Hibernate for database interaction, and MySQL for persistent data storage.

The frontend communicates with the backend using JavaScript Fetch API.

## Features

- Add new student records.
- View all registered students.
- Search student details by ID.
- Update existing student information.
- Delete student records.
- Input validation.
- Global exception handling.
- RESTful API integration.
- MySQL database integration.

## Technologies Used

### Backend
- Java 21
- Spring Boot
- Spring Data JPA
- Hibernate
- REST APIs
- Maven

### Frontend
- HTML5
- CSS3
- JavaScript
- Fetch API

### Database
- MySQL

### Development Tools
- Eclipse IDE
- MySQL Workbench
- Postman
- Visual Studio Code
- Git and GitHub

## Project Architecture

The backend follows a layered architecture.

Student-Management-System/
│
├── backend/
│   └── student-management/
│       ├── src/
│       │   ├── main/
│       │   │   ├── java/com/student/
│       │   │   │   ├── controller/
│       │   │   │   ├── service/
│       │   │   │   ├── repository/
│       │   │   │   ├── entity/
│       │   │   │   ├── exception/
│       │   │   │   └── StudentManagementApplication.java
│       │   │   │
│       │   │   └── resources/
│       │   │       └── application.properties
│       │   │
│       │   └── test/
│       │
│       └── pom.xml
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── .gitignore
└── README.md


### Architecture Components

Layer Responsibilities
1. Controller Layer
   - Handles incoming HTTP requests.
   - Exposes REST APIs (GET, POST, PUT, DELETE).
   - Accepts client requests and returns HTTP responses.
   - Communicates with the Service layer.
2. Service Layer
   - Contains business logic.
   - Performs data processing and validation.
   - Communicates with the Repository layer.
   - Acts as a bridge between Controller and Repository.
3. Repository Layer
   - Performs database operations.
   - Handles CRUD operations (Create, Read, Update, Delete).
   - Communicates with the database.
   - Uses JpaRepository to simplify database operations.
4. Entity Layer
   - Represents database table records.
   - Maps Java objects to database tables using JPA annotations.
   - Defines table columns and relationships.
   - Example: Student entity maps to the students table.
5. Exception Layer
   - Handles application errors and exceptions.
   - Provides meaningful error messages.
   - Handles custom exceptions.
   - Uses @RestControllerAdvice and @ExceptionHandler for centralized exception handling.

## Database Configuration

1. Install MySQL Server.
2. Create a database:

```sql
CREATE DATABASE student_management;
```

3. Configure your database connection in `application.properties`:

```properties
spring.application.name=student-management

spring.datasource.url=jdbc:mysql://localhost:3306/student_management
spring.datasource.username=root
spring.datasource.password=${DB_PASSWORD}

spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

Set the `DB_PASSWORD` environment variable to your MySQL password before starting the application.

Hibernate automatically creates or updates the required database table.

## REST API Endpoints

Base URL:

```text
http://localhost:8080/api/students
```

| HTTP Method | Endpoint | Description |

| POST | `/api/students` | Add a new student |
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/{id}` | Retrieve student by ID |
| PUT | `/api/students/{id}` | Update student details |
| DELETE | `/api/students/{id}` | Delete student by ID |

### Sample JSON Request

```json
{
    "name": "Ananta Rajegore",
    "email": "ananta@gmail.com",
    "course": "Java Full Stack"
}
```

## How to Run the Project

### Prerequisites

- Java JDK 21
- Maven
- MySQL Server
- Eclipse IDE or IntelliJ IDEA
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/Ananta-raje/Student-Management-System.git
```

### Step 2: Configure MySQL

Create the `student_management` database and configure your database credentials using the environment variable described above.

### Step 3: Run the Backend

1. Open the `backend/student-management` folder in Eclipse or IntelliJ IDEA.
2. Update the database configuration.
3. Run `StudentManagementApplication.java`.

The Spring Boot application starts at:

```text
http://localhost:8080
```

### Step 4: Run the Frontend

1. Open the `frontend` folder in Visual Studio Code.
2. Open `index.html`.
3. Run it using the Live Server extension.

The frontend communicates with the Spring Boot backend through REST APIs.

## Validation and Exception Handling

- Used Jakarta Bean Validation annotations such as `@NotBlank` and `@Email`.
- Implemented custom `StudentNotFoundException`.
- Implemented global exception handling using `@RestControllerAdvice`.
- Returned meaningful HTTP error responses for invalid requests and missing student records.

## Future Enhancements

- Search students by ID.
- Improve frontend UI and responsiveness.
- Add pagination and sorting.
- Implement user authentication and authorization.
- Add more advanced student management features.

## Author

**Ananta Rajegore**

B.Tech – Information Technology

GitHub: [Ananta-raje](https://github.com/Ananta-raje)

---

If you find this project useful, feel free to explore the repository.
