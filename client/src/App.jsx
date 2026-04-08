import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import MockTests from './pages/MockTests';
import QuizPage from './pages/QuizPage';
import Materials from './pages/Materials';
import Syllabus from './pages/Syllabus';
import Chatbot from './pages/Chatbot';
import About from './pages/About';

function App() {
    return (
        <AuthProvider>
            <Router>
                <div className="min-h-screen bg-slate-50 flex flex-col">
                    <Navbar />
                    <main className="flex-grow">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route path="/mocktests" element={<MockTests />} />
                            <Route path="/quiz/:quizId" element={<QuizPage />} />
                            <Route path="/materials" element={<Materials />} />
                            <Route path="/syllabus" element={<Syllabus />} />
                            <Route path="/chatbot" element={<Chatbot />} />
                            <Route path="/about" element={<About />} />
                            <Route path="*" element={<Navigate to="/" />} />
                        </Routes>
                    </main>
                    <footer className="bg-white border-t border-slate-100 py-6 mt-auto">
                        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-2">
                            <p className="text-sm text-slate-500">© {new Date().getFullYear()} <span className="font-bold text-primary-600">ECET Master</span> — #1 ECET Preparation Platform</p>
                            <p className="text-xs text-slate-400">Built for TG ECET Diploma Students</p>
                        </div>
                    </footer>
                </div>
            </Router>
        </AuthProvider>
    );
}

export default App;
