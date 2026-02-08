# MERN Stack Machine Test

This project is a MERN stack application built as part of a machine test.
It includes admin authentication, agent management, and CSV-based task
distribution functionality.

## Features
- Admin login using JWT authentication
- Add and manage agents
- Upload CSV file with lead data
- Automatically distribute leads equally among 5 agents
- Store all data in MongoDB
- Fetch agent-wise assigned tasks via API

## Tech Stack
- MongoDB
- Express.js
- React.js
- Node.js

## Setup Instructions

### Backend
1. Navigate to backend folder  
   cd backend
2. Install dependencies  
   npm install
3. Create a `.env` file with:
MONGO_URI=mongodb://127.0.0.1:27017/mern_test
JWT_SECRET=secret123
4. Start server  
npm start

### Frontend
1. Navigate to frontend folder  
cd frontend
2. Install dependencies  
npm install
3. Start app  
npm start

## CSV Format
The uploaded CSV file should contain the following columns:
- FirstName
- Phone
- Notes

## Demo Video
Google Drive link: https://drive.google.com/file/d/1kWgyboVsBhkW4YEaVOQmGz843On-1nQE/view?usp=sharing
