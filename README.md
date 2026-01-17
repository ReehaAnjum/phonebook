Phonebook — Backend + Frontend with MongoDB

Requirements:
- Node.js (18+ recommended) and npm
- MongoDB (local) OR a MongoDB Atlas connection URI

Create files:
- Create the folders backend and frontend under the project root.
- Add the files listed in the project root as shown.

Backend setup (PowerShell on Windows):
1. Open a terminal in the project root and run:
   md backend; md frontend

2. Create files (example using PowerShell):
   Set-Content -Path backend\package.json -Value '<paste package.json contents>'
   (repeat for each file; or use an editor to paste each file)

3. From `backend` folder:
   cd backend
   npm install

4. Copy environment example and edit if needed:
   copy .env.example .env
   (edit .env to set MONGODB_URI if you use Atlas)

5. Start backend:
   npm start
   (or `npm run dev` if you want nodemon)

Frontend:
- Open `frontend/index.html` in a browser, or serve it:
  cd frontend
  npx serve .
  (or `python -m http.server 8080`)

API endpoints:
- POST /api/contacts  { name, phone, email }
- GET  /api/contacts
- GET  /api/contacts/:id
- PUT  /api/contacts/:id
- DELETE /api/contacts/:id

Notes:
- For Windows users who prefer not to install MongoDB locally, use MongoDB Atlas and paste your connection string into `.env`.
- To integrate the original C app with the new backend, call the REST API via `libcurl` or by invoking `curl` from `system()` (quick-and-dirty).
