# ECET Preparation & Doubt Solving Website

A complete platform for engineering diploma students to prepare for the Engineering Common Entrance Test (ECET).

## Features

- **Home Page**: Modern and attractive landing page.
- **About ECET**: Information about the mission and values.
- **Branch-wise Syllabus**: Detailed syllabus for CSE, ECE, EEE, Mechanical, and Civil.
- **Study Materials**: Branch-specific PDF notes and resources.
- **Mock Tests**: Timed MCQs with instant score calculation and analysis.
- **AI Doubt Solver**: OpenAI-powered chatbot for ECET syllabus-related doubts.
- **Authentication**: Secure JWT-based Login and Registration.
- **Student Dashboard**: Track quiz performance and progress.

## Tech Stack

- **Frontend**: React, Tailwind CSS, Lucide Icons, Axios, React Router.
- **Backend**: Node.js, Express, JWT, BcryptJS, OpenAI API.
- **Database**: MongoDB.

## Folder Structure

```text
/
├── client/              # React Frontend
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── context/     # Auth and State management
│   │   ├── pages/       # Page components (Home, Dashboard, etc.)
│   │   └── services/    # API calls
├── server/              # Node.js Backend
│   ├── config/          # DB connection
│   ├── controllers/     # API logic
│   ├── models/          # Mongoose schemas
│   ├── routes/          # Express routes
│   └── utils/           # Helper functions & Seed scripts
```

## Setup Instructions

### 1. Prerequisites
- Node.js installed
- MongoDB installed and running locally

### 2. Backend Setup
```bash
cd server
npm install
```
Create a `.env` file in the `server` directory:
```text
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecet_prep
JWT_SECRET=your_jwt_secret_key
OPENAI_API_KEY=your_openai_api_key
```
Seed the database with initial materials and quizzes:
```bash
npm run seed
```
Start the backend:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd client
npm install
npm run dev
```
The website will be available at `http://localhost:5173`.

## AI Chatbot Usage
The chatbot is designed to only answer ECET-related engineering questions. If asked about unrelated topics, it will politely decline as per the requirements.

## License
MIT
