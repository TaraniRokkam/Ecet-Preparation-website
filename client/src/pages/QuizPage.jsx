import { useState, useEffect, useContext, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { Clock, CheckCircle, ChevronRight, ChevronLeft, Send, AlertTriangle, RotateCcw } from 'lucide-react';

const QuizPage = () => {
    const { quizId } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);

    const [quiz, setQuiz] = useState(null);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState({});
    const [timeLeft, setTimeLeft] = useState(0);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [startTime] = useState(Date.now());

    useEffect(() => {
        if (!user) { navigate('/login'); return; }
        const fetchQuiz = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5001/api/quizzes/${quizId}`, {
                    headers: { Authorization: `Bearer ${user.token}` }
                });
                setQuiz(data);
                setTimeLeft(data.timerInMinutes * 60);
            } catch (err) {
                setError('Quiz not found or failed to load.');
            } finally {
                setLoading(false);
            }
        };
        fetchQuiz();
    }, [quizId, user, navigate]);

    const handleSubmit = useCallback(async (auto = false) => {
        if (isSubmitted || submitting || !quiz) return;
        setSubmitting(true);

        let correctCount = 0;
        const answerDetails = quiz.questions.map((q, i) => {
            const selected = answers[i] || null;
            const correct = selected === q.correctAnswer;
            if (correct) correctCount++;
            return { questionIndex: i, selected, correct };
        });

        const score = parseFloat(((correctCount / quiz.questions.length) * 100).toFixed(2));
        const timeTaken = Math.round((Date.now() - startTime) / 1000);

        try {
            const { data } = await axios.post('http://localhost:5001/api/quizzes/submit', {
                quizId: quiz._id,
                score,
                totalQuestions: quiz.questions.length,
                correctAnswers: correctCount,
                wrongAnswers: quiz.questions.length - correctCount,
                timeTaken,
                answers: answerDetails
            }, { headers: { Authorization: `Bearer ${user.token}` } });
            setResult(data);
            setIsSubmitted(true);
        } catch (err) {
            setError('Failed to submit quiz. Please try again.');
            setSubmitting(false);
        }
    }, [isSubmitted, submitting, quiz, answers, user, startTime]);

    // Timer
    useEffect(() => {
        if (!quiz || isSubmitted || timeLeft <= 0) return;
        if (timeLeft === 0) { handleSubmit(true); return; }
        const timer = setTimeout(() => setTimeLeft(t => t - 1), 1000);
        return () => clearTimeout(timer);
    }, [timeLeft, isSubmitted, quiz, handleSubmit]);

    const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

    if (!user) return null;

    if (loading) return (
        <div className="text-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
            <p className="text-gray-500">Loading quiz...</p>
        </div>
    );

    if (error && !quiz) return (
        <div className="max-w-md mx-auto mt-20 text-center p-10 bg-white rounded-2xl shadow border border-gray-100">
            <AlertTriangle className="w-12 h-12 text-red-400 mx-auto mb-4" />
            <p className="text-gray-700 font-medium mb-6">{error}</p>
            <button onClick={() => navigate('/mocktests')} className="bg-primary-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-primary-700">
                Back to Mock Tests
            </button>
        </div>
    );

    if (isSubmitted && result) {
        const pct = parseFloat(result.score);
        const grade = pct >= 80 ? { label: 'Excellent!', color: 'text-green-600', bg: 'bg-green-50' }
            : pct >= 60 ? { label: 'Good Job!', color: 'text-blue-600', bg: 'bg-blue-50' }
            : pct >= 40 ? { label: 'Keep Practicing', color: 'text-yellow-600', bg: 'bg-yellow-50' }
            : { label: 'Needs Improvement', color: 'text-red-600', bg: 'bg-red-50' };

        return (
            <div className="max-w-2xl mx-auto py-12 px-4">
                <div className="bg-white p-10 rounded-2xl shadow-xl text-center border border-gray-100">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-12 h-12 text-green-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-1">Quiz Completed!</h2>
                    <p className="text-gray-500 mb-2">{quiz.title}</p>
                    <span className={`inline-block px-4 py-1 rounded-full text-sm font-bold mb-8 ${grade.bg} ${grade.color}`}>{grade.label}</span>

                    <div className="grid grid-cols-3 gap-4 mb-8">
                        <div className="bg-gray-50 p-4 rounded-xl">
                            <p className="text-xs text-gray-500 uppercase font-bold mb-1">Score</p>
                            <p className={`text-3xl font-black ${grade.color}`}>{result.score}%</p>
                        </div>
                        <div className="bg-green-50 p-4 rounded-xl">
                            <p className="text-xs text-green-600 uppercase font-bold mb-1">Correct</p>
                            <p className="text-3xl font-black text-green-700">{result.correctAnswers}</p>
                        </div>
                        <div className="bg-red-50 p-4 rounded-xl">
                            <p className="text-xs text-red-600 uppercase font-bold mb-1">Wrong</p>
                            <p className="text-3xl font-black text-red-700">{result.wrongAnswers}</p>
                        </div>
                    </div>

                    {/* Answer Review */}
                    <div className="text-left mb-8 space-y-3 max-h-72 overflow-y-auto">
                        <h3 className="font-bold text-gray-700 text-sm uppercase tracking-wide mb-3">Answer Review</h3>
                        {quiz.questions.map((q, i) => {
                            const selected = answers[i];
                            const correct = selected === q.correctAnswer;
                            return (
                                <div key={i} className={`p-3 rounded-xl border text-sm ${correct ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}`}>
                                    <p className="font-medium text-gray-800 mb-1">{i + 1}. {q.question}</p>
                                    {!correct && selected && <p className="text-red-600 text-xs">Your answer: {selected}</p>}
                                    <p className={`text-xs font-bold ${correct ? 'text-green-700' : 'text-green-700'}`}>✓ Correct: {q.correctAnswer}</p>
                                    {q.explanation && <p className="text-gray-500 text-xs mt-1 italic">{q.explanation}</p>}
                                </div>
                            );
                        })}
                    </div>

                    <div className="flex space-x-3">
                        <button onClick={() => navigate('/mocktests')} className="flex-1 flex items-center justify-center space-x-2 border border-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-50 transition">
                            <RotateCcw className="w-4 h-4" />
                            <span>More Tests</span>
                        </button>
                        <button onClick={() => navigate('/dashboard')} className="flex-1 bg-primary-600 text-white py-3 rounded-xl font-bold hover:bg-primary-700 transition shadow-lg">
                            View Dashboard
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const question = quiz.questions[currentQuestion];
    const answered = Object.keys(answers).length;

    return (
        <div className="max-w-4xl mx-auto py-8 px-4">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-xl font-bold text-gray-900">{quiz.title}</h2>
                    <p className="text-sm text-gray-500">{quiz.subject} • {answered}/{quiz.questions.length} answered</p>
                </div>
                <div className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-mono text-lg font-bold shadow-sm ${timeLeft < 60 ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-white text-primary-600 border border-gray-100'}`}>
                    <Clock className="w-5 h-5" />
                    <span>{formatTime(timeLeft)}</span>
                </div>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-gray-100 rounded-full h-2 mb-6">
                <div className="bg-primary-600 h-2 rounded-full transition-all" style={{ width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%` }} />
            </div>

            {/* Question navigator */}
            <div className="flex flex-wrap gap-2 mb-6">
                {quiz.questions.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrentQuestion(i)}
                        className={`w-9 h-9 rounded-lg text-sm font-bold transition ${i === currentQuestion ? 'bg-primary-600 text-white' : answers[i] ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-white border border-gray-200 text-gray-500 hover:border-primary-300'}`}
                    >
                        {i + 1}
                    </button>
                ))}
            </div>

            {/* Question card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-6">
                <div className="p-6 bg-gray-50 border-b border-gray-100">
                    <span className="text-xs font-bold text-primary-600 uppercase tracking-wide">Question {currentQuestion + 1} of {quiz.questions.length}</span>
                    <h3 className="text-lg font-semibold text-gray-900 mt-2 leading-relaxed">{question.question}</h3>
                </div>
                <div className="p-6 space-y-3">
                    {question.options.map((option, i) => (
                        <button
                            key={i}
                            onClick={() => setAnswers(prev => ({ ...prev, [currentQuestion]: option }))}
                            className={`w-full text-left p-4 rounded-xl border-2 transition flex items-center justify-between ${answers[currentQuestion] === option ? 'border-primary-600 bg-primary-50 text-primary-900' : 'border-gray-100 hover:border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                        >
                            <div className="flex items-center space-x-3">
                                <span className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold flex-shrink-0 ${answers[currentQuestion] === option ? 'border-primary-600 bg-primary-600 text-white' : 'border-gray-300 text-gray-400'}`}>
                                    {String.fromCharCode(65 + i)}
                                </span>
                                <span className="font-medium">{option}</span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {error && <p className="text-red-600 text-sm mb-4 font-medium">{error}</p>}

            {/* Navigation */}
            <div className="flex items-center justify-between">
                <button
                    onClick={() => setCurrentQuestion(q => q - 1)}
                    disabled={currentQuestion === 0}
                    className="flex items-center space-x-2 text-gray-600 font-bold disabled:opacity-30 px-4 py-2 hover:bg-gray-100 rounded-xl transition"
                >
                    <ChevronLeft className="w-5 h-5" />
                    <span>Previous</span>
                </button>

                {currentQuestion === quiz.questions.length - 1 ? (
                    <button
                        onClick={() => handleSubmit(false)}
                        disabled={submitting}
                        className="bg-primary-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-700 transition flex items-center space-x-2 shadow-lg disabled:opacity-60"
                    >
                        <Send className="w-4 h-4" />
                        <span>{submitting ? 'Submitting...' : 'Submit Test'}</span>
                    </button>
                ) : (
                    <button
                        onClick={() => setCurrentQuestion(q => q + 1)}
                        className="bg-white border border-gray-200 text-gray-700 px-8 py-3 rounded-xl font-bold hover:bg-gray-50 transition flex items-center space-x-2 shadow-sm"
                    >
                        <span>Next</span>
                        <ChevronRight className="w-5 h-5" />
                    </button>
                )}
            </div>
        </div>
    );
};

export default QuizPage;
