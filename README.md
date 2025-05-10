NoteWorthy
We are Grace Finger and Caden Timmerman. We designed this website, NoteWorthy, to be a music blog for all music-lovers! We designed this application for our class, COMS 3190 (Construction of User Interfaces). We hope you enjoy! 

Installation and Setup Instructions:

First, clone the repository by running the following command in your terminal: 
git clone https://git.las.iastate.edu/se-coms-3190/spring-2025/final-project/JK_1.git
Frontend set-up:
Install Dependencies
Once the repository is successfully cloned on your local machine, cd to the /frontend folder. From there, run the following command: 
npm install body-parser cors express mysql2 bootstrap react-bootstrap
Open your package.json file and ensure the “dependencies” section looks like this:

Run Project
Now you are ready to run the frontend of the application. From your frontend terminal, type the following command: npm run dev
The results below should appear in your terminal. Navigate to the localhost link to view the application.

Backend set-up:
Create Local MySQL Database:
The first step in setting up the backend is to set up the database. Our database consists of two tables: artists and users. The database and tables can be set up either in terminal or in the MySQL Workbench. 
Ensure you have MySQL installed on your machine
On Windows, navigate to the directory in which mysql.exe is located
Run the following command in terminal: mysql -u root -p
Create a new user and password and allow all privileges
Run the following commands to create a new database called “secoms3190”:
show schemas;
use mysql;
create database secoms3190;
use secoms3190;
Create a new table in the database called “artists”
From MySQL Workbench:

From Command Line:	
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
Create a new table in the database called “users”
From MySQL Workbench:

From Command Line:
CREATE TABLE `users` (
`id` int NOT NULL AUTO_INCREMENT,
`username` varchar(45) NOT NULL,
`email` varchar(45) NOT NULL,
`password` varchar(45) NOT NULL,
`isLoggedIn` tinyint NOT NULL,
`isAdmin` tinyint NOT NULL,
PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
Run server
Double-check that the urls and endpoints match as expected.
Navigate to project backend folder in terminal
Run the following command: nodemon server.js
Now, the application should be fully functional on your local machine!