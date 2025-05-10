# NoteWorthy

A music blog for all music-lovers!

## About

NoteWorthy was designed by Grace Finger and Caden Timmerman for COMS 3190 (Construction of User Interfaces). This web application serves as a platform for music enthusiasts to share and discover artists.

## Installation and Setup Instructions

### Clone the Repository

```bash
git clone https://git.las.iastate.edu/se-coms-3190/spring-2025/final-project/JK_1.git
```

### Frontend Setup

1. **Navigate to the frontend directory**
   ```bash
   cd /frontend
   ```

2. **Install Dependencies**
   ```bash
   npm install body-parser cors express mysql2 bootstrap react-bootstrap
   ```

3. **Verify Dependencies**  
   Open your `package.json` file and ensure the "dependencies" section is correctly populated.

4. **Run the Frontend**
   ```bash
   npm run dev
   ```
   Navigate to the localhost link that appears in your terminal to view the application.

### Backend Setup

#### Create Local MySQL Database

Our database consists of two tables: `artists` and `users`. You can set up the database either through terminal or MySQL Workbench.

1. **MySQL Setup**
   - Ensure MySQL is installed on your machine
   - On Windows, navigate to the directory where `mysql.exe` is located
   - Run MySQL with administrator privileges:
     ```bash
     mysql -u root -p
     ```
   - Create a new user and password with all privileges

2. **Create Database**
   ```sql
   show schemas;
   use mysql;
   create database secoms3190;
   use secoms3190;
   ```

3. **Create Artists Table**
   ```sql
   CREATE TABLE `artists` (
     `id` int NOT NULL AUTO_INCREMENT,
     `name` varchar(45) NOT NULL,
     `description` varchar(775) NOT NULL,
     `genre` set('alternative','country','indie','rock') NOT NULL,
     `url` varchar(200) NOT NULL,
     `topSongs0` varchar(45) NOT NULL,
     `topSongs1` varchar(45) NOT NULL,
     `topSongs2` varchar(45) NOT NULL,
     `submittedBy` varchar(45) NOT NULL,
     `adminSubmission` tinyint NOT NULL,
     PRIMARY KEY (`id`)
   ) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
   ```

4. **Create Users Table**
   ```sql
   CREATE TABLE `users` (
     `id` int NOT NULL AUTO_INCREMENT,
     `username` varchar(45) NOT NULL,
     `email` varchar(45) NOT NULL,
     `password` varchar(45) NOT NULL,
     `isLoggedIn` tinyint NOT NULL,
     `isAdmin` tinyint NOT NULL,
     PRIMARY KEY (`id`)
   ) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
   ```

#### Start the Backend Server

1. **Navigate to the backend directory**
   ```bash
   cd /backend
   ```

2. **Run the server**
   ```bash
   nodemon server.js
   ```

## Ready to Go!

Your NoteWorthy application should now be fully functional on your local machine. Enjoy exploring and sharing music!