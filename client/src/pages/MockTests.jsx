import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import {
    CheckCircle, Clock, Play, Lock, Award, Target,
    Filter, RotateCcw, TrendingUp, AlertCircle
} from 'lucide-react';

const typeColors = {
    topic: 'bg-blue-100 text-blue-700',
    subject: 'bg-green-100 text-green-700',
    mock: 'bg-purple-100 text-purple-700',
    previous: 'bg-orange-100 text-orange-700',
};

const typeLabel = (t) => {
    if (t === 'previous') return 'Previous Paper';
    if (t === 'mock') return 'Full Mock';
    if (t === 'subject') return 'Subject Quiz';
    return 'Topic Quiz';
};

const ScoreBadge = ({ score }) => {
    const s = parseFloat(score);
    const cls = s >= 70 ? 'bg-green-100 text-green-700' : s >= 40 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700';
    return <span className={`text-xs font-black px-2 py-0.5 rounded-full ${cls}`}>{s}%</span>;
};

const QuizCard = ({ quiz }) => (
    <div className={`bg-white p-6 rounded-2xl shadow-sm border transition group flex flex-col relative ${quiz.completed ? 'border-gray-200 opacity-90' : 'border-gray-100 hover:shadow-md hover:border-primary-200'}`}>
        {/* Completed ribbon */}
        {quiz.completed && (
            <div className="absolute top-3 right-3 flex items-center space-x-1 bg-green-50 border border-green-200 text-green-700 text-xs font-bold px-2 py-1 rounded-full">
                <CheckCircle className="w-3 h-3" />
                <span>Done</span>
            </div>
        )}

        <div className="flex items-center justify-between mb-3 pr-16">
            <span className={`text-xs font-bold px-3 py-1 rounded-full ${typeColors[quiz.type] || 'bg-gray-100 text-gray-600'}`}>
                {typeLabel(quiz.type)}
            </span>
            <span className="text-xs text-gray-400 font-medium">{quiz.subject}</span>
        </div>

        <h3 className="text-base font-bold text-gray-900 mb-1 flex-grow leading-snug">{quiz.title}</h3>

        <div className="flex items-center space-x-1 text-xs text-primary-600 font-bold mb-4">
            <Award className="w-3 h-3" />
            <span className="uppercase tracking-wide">{quiz.topic}</span>
        </div>

        {/* Stats row */}
        <div className="flex items-center justify-between text-gray-500 text-xs mb-4 bg-gray-50 rounded-xl p-3">
            <div className="flex items-center space-x-1">
                <Target className="w-3.5 h-3.5" />
                <span>{quiz.questionCount} Qs</span>
            </div>
            <div className="flex items-center space-x-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{quiz.timerInMinutes} Min</span>
            </div>
            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${quiz.difficulty === 'Easy' ? 'bg-green-100 text-green-700' : quiz.difficulty === 'Hard' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                {quiz.difficulty}
            </span>
        </div>

        {/* Last score if completed */}
        {quiz.completed && quiz.lastScore !== null && (
            <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-xl border border-gray-100">
                <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>Last Score</span>
                </div>
                <div className="flex items-center space-x-2">
                    <ScoreBadge score={quiz.lastScore} />
                    <span className="text-xs text-gray-400">{quiz.attemptCount}x attempted</span>
                </div>
            </div>
        )}

        {/* Action button */}
        {quiz.completed ? (
            <Link
                to={`/quiz/${quiz._id}`}
                className="w-full flex items-center justify-center space-x-2 bg-gray-100 text-gray-700 py-3 rounded-xl font-bold hover:bg-primary-600 hover:text-white transition text-sm"
            >
                <RotateCcw className="w-4 h-4" />
                <span>Retake Test</span>
            </Link>
        ) : (
            <Link
                to={`/quiz/${quiz._id}`}
                className="w-full flex items-center justify-center space-x-2 bg-primary-600 text-white py-3 rounded-xl font-bold hover:bg-primary-700 transition shadow-sm text-sm"
            >
                <Play className="w-4 h-4" />
                <span>Start Test</span>
            </Link>
        )}
    </div>
);

const MockTests = () => {
    const [quizzes, setQuizzes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [filter, setFilter] = useState('all');
    const { user } = useContext(AuthContext);

    useEffect(() => {
        if (!user) { setLoading(false); return; }
        const fetchQuizzes = async () => {
            try {
                const { data } = await axios.get(
                    `http://localhost:5001/api/quizzes?branch=${user.branch}`,
                    { headers: { Authorization: `Bearer ${user.token}` } }
                );
                setQuizzes(data);
            } catch (err) {
                setError('Failed to load quizzes. Please try again.');
            } finally {
                setLoading(false);
            }
        };
        fetchQuizzes();
    }, [user]);

    if (!user) {
        return (
            <div className="max-w-2xl mx-auto mt-20 text-center p-12 bg-white rounded-2xl shadow-lg border border-gray-100">
                <Lock className="w-16 h-16 text-gray-400 mx-auto mb-6" />
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Login to Take Mock Tests</h2>
                <p className="text-gray-600 mb-8">Mock tests are available for registered students only.</p>
                <div className="flex justify-center space-x-4">
                    <Link to="/login" className="bg-primary-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-primary-700">Login Now</Link>
                    <Link to="/register" className="border border-gray-300 px-8 py-3 rounded-lg font-bold hover:bg-gray-50">Register</Link>
                </div>
            </div>
        );
    }

    const filtered = filter === 'all' ? quizzes : quizzes.filter(q => q.type === filter);
    const pending = filtered.filter(q => !q.completed);
    const completed = filtered.filter(q => q.completed);
    const completedCount = quizzes.filter(q => q.completed).length;

    return (
        <div className="max-w-6xl mx-auto py-10 px-4">
            {/* Header */}
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-2">Practice Mock Tests</h1>
                <p className="text-gray-500">
                    Branch: <span className="font-bold text-primary-600">{user.branch}</span>
                    {completedCount > 0 && (
                        <span className="ml-3 inline-flex items-center space-x-1 text-green-600 font-bold text-sm">
                            <CheckCircle className="w-4 h-4" />
                            <span>{completedCount} completed</span>
                        </span>
                    )}
                </p>
            </div>

            {/* Stats bar */}
            <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                    { icon: <Target className="w-5 h-5 text-primary-600" />, label: 'Total Tests', value: quizzes.length, bg: 'bg-primary-50' },
                    { icon: <CheckCircle className="w-5 h-5 text-green-600" />, label: 'Completed', value: completedCount, bg: 'bg-green-50' },
                    { icon: <AlertCircle className="w-5 h-5 text-orange-500" />, label: 'Remaining', value: quizzes.length - completedCount, bg: 'bg-orange-50' },
                ].map((s, i) => (
                    <div key={i} className={`${s.bg} p-4 rounded-2xl flex items-center space-x-3`}>
                        <div className="bg-white p-2 rounded-xl shadow-sm">{s.icon}</div>
                        <div>
                            <p className="text-xs text-gray-500 font-medium">{s.label}</p>
                            <p className="text-2xl font-black text-gray-900">{s.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Filter tabs */}
            <div className="flex items-center space-x-2 mb-8 overflow-x-auto pb-1">
                <Filter className="w-4 h-4 text-gray-400 flex-shrink-0" />
                {['all', 'topic', 'subject', 'mock', 'previous'].map(t => (
                    <button
                        key={t}
                        onClick={() => setFilter(t)}
                        className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition ${filter === t ? 'bg-primary-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-primary-300'}`}
                    >
                        {t === 'all' ? 'All Tests' : typeLabel(t)}
                    </button>
                ))}
            </div>

            {error && (
                <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-xl border border-red-100 text-sm font-medium">{error}</div>
            )}

            {loading ? (
                <div className="text-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4" />
                    <p className="text-gray-500">Loading quizzes...</p>
                </div>
            ) : filtered.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-gray-200">
                    <Target className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                    <p className="text-gray-500 font-medium">No tests available for this filter.</p>
                </div>
            ) : (
                <>
                    {/* Pending tests */}
                    {pending.length > 0 && (
                        <div className="mb-10">
                            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center space-x-2">
                                <Play className="w-5 h-5 text-primary-600" />
                                <span>Available Tests ({pending.length})</span>
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                                {pending.map(quiz => <QuizCard key={quiz._id} quiz={quiz} />)}
                            </div>
                        </div>
                    )}

                    {/* Completed tests */}
                    {completed.length > 0 && (
                        <div>
                            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center space-x-2">
                                <CheckCircle className="w-5 h-5 text-green-600" />
                                <span>Completed Tests ({completed.length})</span>
                                <span className="text-xs text-gray-400 font-normal">— Retake anytime to improve your score</span>
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                                {completed.map(quiz => <QuizCard key={quiz._id} quiz={quiz} />)}
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default MockTests;
