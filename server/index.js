require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.send('ECET Mentor API running...'));

app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/chatbot', require('./routes/chatbotRoutes'));
app.use('/api/quizzes', require('./routes/quizRoutes'));
app.use('/api/materials', require('./routes/materialRoutes'));
app.use('/api/notes', require('./routes/noteRoutes'));
app.use('/api/timetable', require('./routes/timetableRoutes'));

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
