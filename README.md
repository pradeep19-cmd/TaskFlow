# TaskFlow - SaaS Project Management Platform

TaskFlow is a Jira/Trello-inspired full-stack Project Management Platform built with a Spring Boot backend and a React frontend. It allows teams to manage users, projects, tasks, and teams.

## Tech Stack

### Backend
- Java 21
- Spring Boot
- Spring MVC
- Spring Data JPA
- Hibernate
- MySQL
- Maven

### Frontend
- React
- Bootstrap
- Axios
- Vite

## Directory Structure

```text
TaskFlowPROJECT/
├── backend/                  # Spring Boot application
│   ├── src/main/java/com/taskflow/
│   │   ├── config/           # Application configuration
│   │   ├── controller/       # Rest controllers
│   │   ├── dto/              # Data Transfer Objects
│   │   ├── entity/           # JPA database entities
│   │   ├── exception/        # Exception handlers and custom exceptions
│   │   ├── repository/       # Data repositories (JPA)
│   │   ├── service/          # Business logic services
│   │   └── TaskFlowApplication.java
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml               # Maven configuration
│
├── frontend/                 # React application
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   ├── pages/            # Page-level components
│   │   ├── services/         # Axios API service callers
│   │   ├── App.jsx           # Main App component
│   │   ├── main.jsx          # Entry point
│   │   └── index.css         # Styling
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
```

## Running the Application

### Backend Setup
1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Build the project:
   ```bash
   mvn clean install
   ```
3. Run the application:
   ```bash
   mvn spring-boot:run
   ```

### Frontend Setup
1. Navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
