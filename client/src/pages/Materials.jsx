import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { BookOpen, FileText, Zap, Lock, Search, ChevronDown, ChevronUp, Star, Download } from 'lucide-react';

const API = 'http://localhost:5001/api';

const Materials = () => {
    const { user } = useContext(AuthContext);
    const [materials, setMaterials] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [activeTab, setActiveTab] = useState('notes');
    const [expanded, setExpanded] = useState(null);

    useEffect(() => {
        if (!user) { setLoading(false); return; }
        axios.get(`${API}/materials?branch=${user.branch}`, { headers: { Authorization: `Bearer ${user.token}` } })
            .then(r => setMaterials(r.data))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [user]);

    if (!user) return (
        <div className="max-w-xl mx-auto mt-20 text-center p-10 bg-white rounded-2xl shadow border border-slate-100">
            <Lock className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h2 className="text-2xl font-black text-slate-900 mb-2">Login to Access Materials</h2>
            <p className="text-slate-500 mb-6">Study materials are available for registered students.</p>
            <div className="flex justify-center gap-3">
                <Link to="/login" className="px-6 py-2.5 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700">Login</Link>
                <Link to="/register" className="px-6 py-2.5 border border-slate-200 rounded-xl font-bold hover:bg-slate-50">Register</Link>
            </div>
        </div>
    );

    const tabs = [
        { key: 'notes', label: 'Study Notes', icon: <BookOpen className="w-4 h-4" /> },
        { key: 'formula', label: 'Formula Sheets', icon: <Zap className="w-4 h-4" /> },
        { key: 'revision', label: 'Quick Revision', icon: <Star className="w-4 h-4" /> },
        { key: 'pyq', label: 'PYQ Papers', icon: <FileText className="w-4 h-4" /> },
    ];

    const filtered = materials.filter(m =>
        m.type === activeTab &&
        (m.title.toLowerCase().includes(search.toLowerCase()) ||
         m.subject.toLowerCase().includes(search.toLowerCase()) ||
         m.topic.toLowerCase().includes(search.toLowerCase()))
    );

    const grouped = filtered.reduce((acc, m) => {
        const key = m.subject;
        if (!acc[key]) acc[key] = [];
        acc[key].push(m);
        return acc;
    }, {});

    const typeColors = { notes: 'bg-blue-50 text-blue-700 border-blue-100', formula: 'bg-violet-50 text-violet-700 border-violet-100', revision: 'bg-amber-50 text-amber-700 border-amber-100', pyq: 'bg-emerald-50 text-emerald-700 border-emerald-100' };

    return (
        <div className="max-w-6xl mx-auto px-4 py-8 animate-fade-in">
            <div className="mb-8">
                <h1 className="text-3xl font-black text-slate-900 mb-1">Study Materials</h1>
                <p className="text-slate-500">Branch: <span className="font-bold text-primary-600">{user.branch}</span> — Notes, formulas, revision guides & PYQ papers</p>
            </div>

            {/* Search */}
            <div className="relative mb-6">
                <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                <input type="text" placeholder="Search topics, subjects..." value={search} onChange={e => setSearch(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-slate-800 shadow-sm" />
            </div>

            {/* Tabs */}
            <div className="flex space-x-2 mb-8 overflow-x-auto pb-1">
                {tabs.map(t => (
                    <button key={t.key} onClick={() => setActiveTab(t.key)}
                        className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition border ${activeTab === t.key ? 'bg-primary-600 text-white border-primary-600 shadow-md' : 'bg-white text-slate-600 border-slate-200 hover:border-primary-300'}`}>
                        {t.icon}<span>{t.label}</span>
                        <span className={`text-xs px-1.5 py-0.5 rounded-full ${activeTab === t.key ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>
                            {materials.filter(m => m.type === t.key).length}
                        </span>
                    </button>
                ))}
            </div>

            {loading ? (
                <div className="text-center py-20"><div className="w-10 h-10 border-2 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto" /></div>
            ) : Object.keys(grouped).length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-slate-200">
                    <BookOpen className="w-12 h-12 text-slate-200 mx-auto mb-3" />
                    <p className="text-slate-400 font-medium">No {activeTab} materials found{search ? ` for "${search}"` : ''}.</p>
                </div>
            ) : (
                <div className="space-y-6">
                    {Object.entries(grouped).map(([subject, items]) => (
                        <div key={subject} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                            <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                                <h2 className="font-black text-slate-800 flex items-center space-x-2">
                                    <BookOpen className="w-5 h-5 text-primary-600" />
                                    <span>{subject}</span>
                                    <span className="text-xs bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full font-bold">{items.length}</span>
                                </h2>
                            </div>
                            <div className="divide-y divide-slate-50">
                                {items.map((m, i) => (
                                    <div key={i} className="p-5">
                                        <div className="flex items-start justify-between cursor-pointer" onClick={() => setExpanded(expanded === `${subject}-${i}` ? null : `${subject}-${i}`)}>
                                            <div className="flex-1">
                                                <div className="flex items-center space-x-2 mb-1">
                                                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${typeColors[m.type]}`}>{m.topic}</span>
                                                    {m.year && <span className="text-xs bg-orange-50 text-orange-700 border border-orange-100 px-2 py-0.5 rounded-full font-bold">Year: {m.year}</span>}
                                                </div>
                                                <h3 className="font-bold text-slate-900">{m.title}</h3>
                                                {m.description && <p className="text-sm text-slate-500 mt-1">{m.description}</p>}
                                            </div>
                                            <button className="ml-4 p-1 text-slate-400 hover:text-primary-600 transition flex-shrink-0">
                                                {expanded === `${subject}-${i}` ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                                            </button>
                                        </div>

                                        {expanded === `${subject}-${i}` && (
                                            <div className="mt-4 space-y-4 animate-fade-in">
                                                {m.content && (
                                                    <div className="bg-slate-50 rounded-xl p-4">
                                                        <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">{m.content}</p>
                                                    </div>
                                                )}
                                                {m.keyPoints?.length > 0 && (
                                                    <div>
                                                        <h4 className="text-xs font-black text-slate-500 uppercase tracking-wide mb-2">Key Points</h4>
                                                        <ul className="space-y-1.5">
                                                            {m.keyPoints.map((kp, j) => (
                                                                <li key={j} className="flex items-start space-x-2 text-sm text-slate-700">
                                                                    <span className="w-5 h-5 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 mt-0.5">{j + 1}</span>
                                                                    <span>{kp}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                )}
                                                {m.formulas?.length > 0 && (
                                                    <div>
                                                        <h4 className="text-xs font-black text-slate-500 uppercase tracking-wide mb-2">Formulas</h4>
                                                        <div className="flex flex-wrap gap-2">
                                                            {m.formulas.map((f, j) => (
                                                                <span key={j} className="bg-violet-50 border border-violet-100 text-violet-800 text-sm font-mono px-3 py-1.5 rounded-lg">{f}</span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                                {m.questions?.length > 0 && (
                                                    <div>
                                                        <h4 className="text-xs font-black text-slate-500 uppercase tracking-wide mb-3">Questions</h4>
                                                        <div className="space-y-3">
                                                            {m.questions.map((q, j) => (
                                                                <div key={j} className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                                                                    <p className="font-semibold text-slate-800 text-sm mb-2">{j + 1}. {q.question}</p>
                                                                    <div className="grid grid-cols-2 gap-1.5 mb-2">
                                                                        {q.options.map((opt, k) => (
                                                                            <span key={k} className={`text-xs px-2 py-1 rounded-lg ${opt === q.answer ? 'bg-green-100 text-green-800 font-bold border border-green-200' : 'bg-white text-slate-600 border border-slate-200'}`}>
                                                                                {String.fromCharCode(65 + k)}. {opt}
                                                                            </span>
                                                                        ))}
                                                                    </div>
                                                                    {q.explanation && <p className="text-xs text-slate-500 italic border-t border-slate-100 pt-2 mt-2">💡 {q.explanation}</p>}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Materials;
