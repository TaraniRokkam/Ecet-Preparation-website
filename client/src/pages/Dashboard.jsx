import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Target, Award, CheckCircle, TrendingUp, MessageSquare, Bot, Play, BookOpen, ArrowRight, Flame, BarChart2, Clock, Search } from 'lucide-react';

const API = 'http://localhost:5001/api';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) { navigate('/login'); return; }
        axios.get(`${API}/quizzes/results`, { headers: { Authorization: `Bearer ${user.token}` } })
            .then(r => setResults(r.data))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [user, navigate]);

    if (!user) return null;

    const total = results.length;
    const avg = total > 0 ? (results.reduce((a, r) => a + parseFloat(r.score), 0) / total).toFixed(1) : 0;
    const topics = [...new Set(results.map(r => r.quiz?.topic).filter(Boolean))].length;
    const best = total > 0 ? Math.max(...results.map(r => parseFloat(r.score))).toFixed(1) : 0;

    const stats = [
        { label: 'Tests Taken', value: total, icon: <Target className="w-5 h-5 text-primary-600" />, bg: 'bg-primary-50', color: 'text-primary-600' },
        { label: 'Avg Score', value: `${avg}%`, icon: <Award className="w-5 h-5 text-yellow-600" />, bg: 'bg-yellow-50', color: 'text-yellow-600' },
        { label: 'Topics Done', value: topics, icon: <CheckCircle className="w-5 h-5 text-green-600" />, bg: 'bg-green-50', color: 'text-green-600' },
        { label: 'Best Score', value: `${best}%`, icon: <TrendingUp className="w-5 h-5 text-violet-600" />, bg: 'bg-violet-50', color: 'text-violet-600' },
    ];

    const scoreColor = (s) => parseFloat(s) >= 70 ? 'text-green-600 bg-green-50' : parseFloat(s) >= 40 ? 'text-yellow-600 bg-yellow-50' : 'text-red-600 bg-red-50';

    return (
        <div className="max-w-7xl mx-auto px-4 py-8 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-violet-600 rounded-2xl flex items-center justify-center text-white text-2xl font-black shadow-lg">
                        {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <h1 className="text-2xl font-black text-slate-900">Welcome, {user.name.split(' ')[0]}! 👋</h1>
                        <p className="text-slate-500 text-sm">Branch: <span className="font-bold text-primary-600">{user.branch}</span> • Keep pushing!</p>
                    </div>
                </div>
                <Link to="/mocktests" className="inline-flex items-center space-x-2 bg-primary-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-primary-700 transition shadow-md text-sm">
                    <Play className="w-4 h-4" /><span>Start Mock Test</span>
                </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {stats.map((s, i) => (
                    <div key={i} className="bg-white rounded-2xl border border-slate-100 p-5 flex items-center space-x-3 shadow-sm">
                        <div className={`${s.bg} p-3 rounded-xl`}>{s.icon}</div>
                        <div>
                            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wide">{s.label}</p>
                            <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Results */}
                <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                    <div className="flex items-center justify-between mb-5">
                        <h2 className="font-black text-slate-900 flex items-center space-x-2">
                            <BarChart2 className="w-5 h-5 text-primary-600" /><span>Recent Performance</span>
                        </h2>
                        {results.length > 0 && <Link to="/mocktests" className="text-xs text-primary-600 font-bold hover:underline">More Tests →</Link>}
                    </div>
                    {loading ? (
                        <div className="flex justify-center py-12"><div className="w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" /></div>
                    ) : results.length > 0 ? (
                        <div className="space-y-3">
                            {results.slice(0, 7).map((r, i) => (
                                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-8 h-8 bg-white rounded-lg border border-slate-200 flex items-center justify-center">
                                            <Target className="w-4 h-4 text-slate-400" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-800 text-sm">{r.quiz?.title || 'Quiz'}</p>
                                            <p className="text-xs text-slate-400">{r.quiz?.subject} • {new Date(r.submittedAt).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <span className="text-xs text-slate-400">{r.correctAnswers}/{r.totalQuestions}</span>
                                        <span className={`text-sm font-black px-3 py-1 rounded-lg ${scoreColor(r.score)}`}>{parseFloat(r.score)}%</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 border-2 border-dashed border-slate-100 rounded-2xl">
                            <Target className="w-10 h-10 text-slate-200 mx-auto mb-3" />
                            <p className="text-slate-400 font-medium text-sm">No tests taken yet.</p>
                            <Link to="/mocktests" className="text-primary-600 text-sm font-bold hover:underline mt-1 inline-block">Start your first test →</Link>
                        </div>
                    )}
                </div>

                {/* Sidebar */}
                <div className="space-y-4">
                    <div className="bg-gradient-to-br from-primary-600 to-violet-700 p-6 rounded-2xl text-white relative overflow-hidden">
                        <Bot className="absolute -bottom-3 -right-3 w-20 h-20 text-white/10" />
                        <div className="relative">
                            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-3">
                                <MessageSquare className="w-5 h-5 text-white" />
                            </div>
                            <h3 className="font-black text-lg mb-1">AI Tutor Ready</h3>
                            <p className="text-primary-100 text-sm mb-4">Ask doubts in Telugu or English. Get instant ECET explanations.</p>
                            <Link to="/chatbot" className="inline-flex items-center space-x-2 bg-white text-primary-700 px-4 py-2 rounded-xl font-bold text-sm hover:bg-primary-50 transition">
                                <span>Ask a Doubt</span><ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                        <h3 className="font-black text-slate-900 mb-4 text-sm">Quick Access</h3>
                        <div className="space-y-1">
                            {[
                                { to: '/materials', icon: <BookOpen className="w-4 h-4 text-primary-600" />, label: 'Study Materials' },
                                { to: '/syllabus', icon: <Search className="w-4 h-4 text-primary-600" />, label: 'View Syllabus' },
                                { to: '/mocktests', icon: <Target className="w-4 h-4 text-primary-600" />, label: 'Mock Tests' },
                            ].map((item, i) => (
                                <Link key={i} to={item.to} className="flex items-center justify-between group p-2.5 hover:bg-slate-50 rounded-xl transition">
                                    <div className="flex items-center space-x-3">
                                        {item.icon}
                                        <span className="text-sm font-semibold text-slate-700">{item.label}</span>
                                    </div>
                                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-primary-600 transition" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Subject performance */}
                    {results.length > 0 && (
                        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                            <h3 className="font-black text-slate-900 mb-4 text-sm">Subject Performance</h3>
                            <div className="space-y-3">
                                {Object.entries(
                                    results.reduce((acc, r) => {
                                        const sub = r.quiz?.subject || 'Unknown';
                                        if (!acc[sub]) acc[sub] = { total: 0, count: 0 };
                                        acc[sub].total += parseFloat(r.score);
                                        acc[sub].count++;
                                        return acc;
                                    }, {})
                                ).slice(0, 4).map(([sub, data], i) => {
                                    const avg = (data.total / data.count).toFixed(0);
                                    return (
                                        <div key={i}>
                                            <div className="flex justify-between text-xs mb-1">
                                                <span className="font-semibold text-slate-700">{sub}</span>
                                                <span className="font-bold text-primary-600">{avg}%</span>
                                            </div>
                                            <div className="w-full bg-slate-100 rounded-full h-1.5">
                                                <div className={`h-1.5 rounded-full ${parseInt(avg) >= 70 ? 'bg-green-500' : parseInt(avg) >= 40 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${avg}%` }} />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
