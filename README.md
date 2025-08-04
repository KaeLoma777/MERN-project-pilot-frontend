Project Name: Project Pilot 

Project Pilot is a basic full-stack project managment app that lets users securely log in or register, and then create,view, edit or delete their projects. It's designed to be a simple productivity tool with full CRUD functionality and a responsive user interface.


Features:

- User authentication (Register/Login/Logout)
- Personalized dashboard with greeting
- Create, view, update, and delete projects
- Secure backend with JWT - based authentication
- Responsive frontend built with React
- Clear feedback for errors and loading states

🛠️ Tech Stack

# Frontend:
- React + Vite
- JSX
- Context API
- CSS
- React Router

# Backend:
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcrypt for hashing passwords

📁 Folder Structure:

backend/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── package-lock.json
├── package.json
└── server.js

frontend/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md

⚙️ Backend Setup
1. git clone https://github.com/KaeLoma777/MERN-project-pilot

2. cd project-pilot-backend

3. npm install for all dependencies

4. Create .env file and add variables:
    PORT=5000
    MONGODB_URI=mongodb+srv://yourusername:yourpassword@cluster.2znkhcn.mongodb.net/project-pilot?
    JWT_SECRET=your_jwt_secret

5. npm run dev to start your backend

⚙️ Frontend Setup
1. git clone https://github.com/KaeLoma777/MERN-project-pilot-frontend 

2. cd project-pilot-frontend

3. npm install for all dependencies

4. npm run dev to start your frontend 
    Frontend will run on http://localhost:5173


📁 Project Routes:

POST    /api/projects       Create a new project. It requires name and description
GET     /api/projects       Get all projects belonging to the logged-in user
GET     /api/projects/:id   Get a single project by Id
PUT     /api/projects/:id   Update a project's name or description
DELETE  /api/projects/:id   Delete a project by Id.


🔐 Authentication

# Registration 
- When a user submits their name, email, and password, we:
  1. Check if the email already exists
  2. Hash the password using bcrypt
  3. Save the new user in MongoDB
  4. Generate a JWT token with the user’s ID
  5. Return the token and user info to the frontend


🚧 Challenges I Faced

## Backend Challenges:
- Error 500 Overload: I kept getting 500 errors when testing registration and login in Postman. It was very frustrating until I realized some of my issues were small mistakes like typos in variable names or forgetting middleware.

- Incorrect Password Check: In my loginUser controller, I accidentally typed (!Match) instead of (!isMatch), which silently broke the login process until I caught it.

- Environment Variable Typo: I used Process.env.JWT_SECRET with a capital "P" instead of process.env.JWT_SECRET. That tiny typo blocked JWT creation and caused confusing errors.

- Module Import Confusion: I forgot to include .js at the end of import paths (like '../middleware/authMiddleware') which caused “module not found” errors. I learned ES Modules in Node.js are picky about file extensions.

- Default vs Named Exports: I was importing my middleware using curly braces, but it was a default export. That mismatch threw errors until I figured out the difference.

- JWT Header Struggles in Postman: I didn’t understand how to send tokens correctly in the Authorization header. Once I learned the “Bearer token” format, it clicked — like giving Postman a keycard to access protected routes.

- Port Confusion: I kept sending requests to port 3000 (frontend) instead of 5000 (backend). Classic mix-up!

- Forgotten Routes: I ran into crashes because I forgot to import and use some route files in server.js. I learned the hard way that Express won’t magically know about your routes — you have to wire everything up.


## Frontend Challenges:
- Return Placement Error: I accidentally placed the return statement outside of my component function, which caused weird bugs. I was frustrated because I had no red errors

- Redundant Imports: I had imports like Children and useContext that were showing as faded or unused, and I wasn’t sure if I did something wrong. I learned that it’s okay to import things in advance, as long as you eventually use them or clean them up.

- Tailwind CSS setup was a mess. I tried following the Tailwind installation docs and my classroom setup, but neither worked. At one point, all my 
styles disappeared and my app looked like it came from 1999. I couldn’t generate the tailwind.config.js file and ran into a bunch of terminal errors. After trying everything, I decided not to waste more time and moved on to basic CSS.

- Stuff kept disappearing after styling, my input fields and even some text (like the user name) would disappear or blend into the background. I had to keep tweaking text color and background classes to make things readable again.

- It didn’t look how I expected so I copied a working code from another project and it still didn't look the same in mine. That mismatch was frustrating and slowed me down because I kept trying to fix things that didn’t look right.