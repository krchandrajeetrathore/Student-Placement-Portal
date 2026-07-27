Student Placement Portal

A web application built with AngularJS to help colleges manage student placement records and company drives — replacing manual, Excel-based tracking with a centralized, real-time system.

🚀 Features
Student Management — Add, edit, and delete student records (name, roll no, branch, CGPA, status)
Placement Drive Tracking — Log company drives with role, package, date, and eligibility
Live Status Badges — Color-coded indicators: Placed / In Process / Not Placed
Search & Filter — Instantly find students by name, roll number, branch, or status
Live Dashboard — Real-time counts of total students, placed students, and active drives
REST API Integration — Data is fetched and saved via $http, so it persists on refresh
🛠️ Tech Stack
AngularJS 1.x — Frontend framework (two-way data binding, SPA structure)
HTML5 / CSS3 — Structure and responsive styling
$http Service — For GET / POST / PUT / DELETE requests
MockAPI — REST API backend for storing student data
📂 Project Structure
├── index.html      # Main HTML structure
├── style.css       # Styling
└── app.js          # AngularJS controller, service & API logic
 How to Run
Clone this repository
bash
   git clone <your-repo-url>
Open index.html directly in your browser — no server setup required, since data is fetched from a live REST API. 
API

Student data is managed through a REST API (MockAPI) with the following operations:

Method	Description
GET	Fetch all students
POST	Add a new student
PUT	Update a student
DELETE	Delete a student
  Future Scope
Full backend with Node.js + MongoDB for production use
Login system with role-based access (student / placement cell / recruiter)
Resume upload & auto-shortlisting
Email/SMS notifications for upcoming drives
Placement analytics (branch-wise %, package trends)
About

Built as a academic project for B.Tech (Cloud Computing) — Parul Institute of Engineering and Technology.
