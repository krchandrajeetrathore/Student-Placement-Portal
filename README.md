# Student Placement Portal
   A simple web app built with AngularJS to manage student placement records and company drives for a college. Made this to replace the usual Excel sheet tracking  with something centralized and real-time.

## Features
  - Add, edit and delete student records (name, roll no, branch, CGPA, status)
  - Track placement drives — company, role, package, date, eligibility
  - Status badges for Placed / In Process / Not Placed  
  - Search and filter students by name, roll number, branch or status
  - Dashboard showing live counts — total students, placed, active drives
  - Data is stored using a REST API so nothing is lost on refresh

## Tech Stack
  - AngularJS 1.x
  - HTML5 / CSS3
  - $http service for GET / POST / PUT / DELETE requests
  - MockAPI as the backend

## Project Structure
  ├── index.html # Main HTML structure
  
  ├── style.css # Styling
  
  └── app.js # Controller, service and API logic


## How to Run
1. Clone the repo  https://github.com/krchandrajeetrathore/Student-Placement-Portal
2. Just open `index.html` in your browser. No server setup needed, it fetches data from a live API.

## API
| Method | Description |
|--------|-------------|
| GET    | Fetch all students |
| POST   | Add a new student |
| PUT    | Update a student |
| DELETE | Delete a student |

## What's Next
- Proper backend with Node.js + MongoDB
- Login system (student / placement cell / recruiter)
- Resume upload
- Notifications for upcoming drives
- Basic analytics (branch-wise placement %, package trends)

## About
  Built as an academic project for B.Tech (Cloud Computing) at Parul Institute of Engineering and Technology.
