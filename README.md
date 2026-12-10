🚀 Full Stack Development Internship – Cognifyz Technologies

Welcome to my Full Stack Development Internship Project Repository!

As part of this internship, the requirement was to successfully complete at least 5 out of 8 assigned tasks. However, I went above and beyond by successfully implementing all 8 tasks, developing a robust, database-driven web application from scratch.

This project demonstrates my practical knowledge and hands-on experience in full-stack web development, backend development, database management, authentication, API integration, and responsive UI design.

🛠️ Technologies Used
Backend: Node.js, Express.js
Database: MongoDB, Mongoose
Templating Engine: EJS (Server-Side Rendering)
Frontend: HTML5, CSS3, Bootstrap 5, Vanilla JavaScript
Validation: Express-Validator (Server-Side), HTML5/JavaScript (Client-Side)
Authentication: bcryptjs, express-session
External API Integration: Axios (GitHub API)
🚀 How to Run This Project Locally

Follow these steps to clone and run the project on your local machine.

Prerequisites

Make sure you have the following installed:

Node.js (Download here), which includes npm.
MongoDB Atlas (Get started here) account for database hosting.
Step 1: Clone the Repository

Open your terminal and execute the following commands:

bash
git clone https://github.com/Sanjay-Muddebihal/cognifyz-internship.git

cd cognifyz-internship

Step 2: Install Dependencies

Install all the required project dependencies by running:

bash
npm install

Step 3: Set Up the Database (MongoDB Atlas)
Log in to your MongoDB Atlas account and create a free cluster.
Create a database user with a username and password.
Configure Network Access. For testing, you can allow access from anywhere using 0.0.0.0/0. For better security, restrict access to your own IP address.
Navigate to Connect → Drivers and copy your MongoDB connection string.
Open the server.js file in your code editor.
Locate the following line:
javascript
const MONGO_URI = 'YOUR_MONGODB_URI_HERE';

Replace the placeholder with your actual MongoDB connection string. Make sure to replace <db_password> with your database password.

Example:

javascript
const MONGO_URI = 'mongodb+srv://myuser:mypassword@sanjay.scrbwin.mongodb.net/?retryWrites=true&w=majority';


Note: Never share your MongoDB username, password, or connection string publicly. For better security, use environment variables (.env) instead of hardcoding sensitive credentials.

Step 4: Start the Server

Run the following command to start the application:

bash
node server.js


If everything is configured correctly, you should see the following messages in your terminal:

text
✅ Connected to MongoDB
✅ Server running at http://localhost:3000

Step 5: View the Application

Open your preferred web browser and visit:

http://localhost:3000

Your application should now be running successfully on your local machine! 🎉

🎯 Internship Tasks

Successfully completed all 8 out of 8 tasks assigned as part of the Cognifyz Technologies Full Stack Development Internship.

This internship provided an excellent opportunity to strengthen my technical skills and gain practical experience in building full-stack web applications.

👨‍💻 Developed By
Sanjay Muddebihal
Full Stack Development Intern
Cognifyz Technologies

GitHub: Sanjay-Muddebihal (https://github.com/Sanjay-Muddebihal) 

Project Repository: cognifyz-internship

⭐ If you find this project interesting, don't forget to give the repository a star!

Thank you, Cognifyz Technologies, for providing this valuable learning opportunity! 🚀