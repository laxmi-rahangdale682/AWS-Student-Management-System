AWS Student Management System

Project Overview

The AWS Student Management System is a cloud-based web application developed to manage student information efficiently. The main purpose of this project is to understand and implement cloud computing, backend development, database connectivity, and deployment using AWS services.

This project allows users to add, view, and delete student records through a web interface. Student information is stored in an AWS RDS MySQL database.

Why I Built This Project

I developed this project to gain practical knowledge of AWS Cloud and DevOps technologies.

The main objectives were:

- To understand how cloud infrastructure works.
- To deploy a web application on AWS EC2.
- To connect an application with an AWS RDS database.
- To understand frontend and backend communication.
- To learn how Nginx works as a reverse proxy.
- To understand Git and GitHub for version control.
- To practice application deployment in a real cloud environment.

Technologies and Services Used

AWS Cloud Services

1. Amazon VPC

- Created an isolated virtual network.
- Configured public and private subnets.
- Used route tables to manage network traffic.

2. Amazon EC2

- Used Ubuntu Server to host the application.
- Deployed and ran the Node.js backend.

3. Amazon RDS

- Used MySQL as the relational database.
- Stored student information in the database.
- Connected the backend application to RDS.

4. Security Groups

- Configured inbound and outbound traffic rules.
- Restricted database access to the application server.

5. Internet Gateway

- Enabled internet connectivity for the public subnet.

Development Technologies

- HTML – Webpage structure.
- CSS – Website styling.
- JavaScript – Frontend functionality.
- Node.js – Backend JavaScript runtime.
- Express.js – Backend framework and API development.
- MySQL – Database management.
- Nginx – Reverse proxy and web server.
- Git – Version control.
- GitHub – Source code hosting.

Project Features

- Add new student records.
- View student records.
- Delete student records.
- Store student information in MySQL.
- Connect the backend with AWS RDS.
- Access the application through a web browser.

Application Architecture

The application follows a simple three-tier architecture:

1. Presentation Layer – HTML, CSS and JavaScript.
2. Application Layer – Node.js and Express.js running on EC2.
3. Database Layer – MySQL hosted on Amazon RDS.

How the Application Works

1. The user opens the Student Management website.
2. The frontend sends requests to the backend APIs.
3. The Node.js and Express.js backend processes the requests.
4. The backend communicates with the AWS RDS MySQL database.
5. Student information is retrieved or updated.
6. The response is returned to the frontend.

Backend API Endpoints

Method| Endpoint| Purpose
GET| /api/health| Check database connectivity
GET| /api/students| Retrieve students
POST| /api/students| Add a student
DELETE| /api/students/:id| Delete a student

Project Structure

AWS-Student-Management-System/
│
├── app.js
├── package.json
├── package-lock.json
├── README.md
│
└── public/
    ├── index.html
    ├── style.css
    └── script.js

Security Implementation

- Used AWS Security Groups to control network access.
- Kept the RDS database in private subnets.
- Used environment variables for database credentials.
- Excluded sensitive ".env" files from GitHub using ".gitignore".

Learning Outcomes

Through this project, I gained practical experience in:

- AWS VPC and networking.
- EC2 instance configuration.
- RDS MySQL database connectivity.
- Node.js and Express.js backend development.
- REST API implementation.
- Nginx reverse proxy configuration.
- Git and GitHub version control.
- Cloud application deployment.

Author

Laxmi Rahangdale

Cloud and DevOps Learner

GitHub: https://github.com/laxmi-rahangdale682

Conclusion

This project helped me understand how to build and deploy a web application using AWS Cloud services. It provided hands-on experience with cloud infrastructure, backend development, database integration, networking, and application deployment.
