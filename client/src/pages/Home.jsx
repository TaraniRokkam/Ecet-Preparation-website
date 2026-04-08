import { Link } from 'react-router-dom';
import { Zap, BookOpen, ClipboardList, MessageSquare, BarChart2, ArrowRight, CheckCircle, Star, Users, Trophy, Target, Brain, FileText } from 'lucide-react';

const Home = () => {
    const features = [
        { icon: <BookOpen className="w-6 h-6 text-blue-600" />, bg: 'bg-blue-50', title: 'Branch-wise Study Materials', desc: 'Topic notes, formula sheets & revision guides for CSE, ECE, EEE, Mechanical & Civil.', link: '/materials' },
        { icon: <ClipboardList className="w-6 h-6 text-violet-600" />, bg: 'bg-violet-50', title: 'Mock Tests & PYQ Papers', desc: 'Topic quizzes, subject tests, full mocks & previous year papers with instant results.', link: '/mocktests' },
        { icon: <MessageSquare className="w-6 h-6 text-emerald-600" />, bg: 'bg-emerald-50', title: 'AI Doubt Solver', desc: 'Ask doubts in Telugu or English. Get step-by-step explanations 24/7.', link: '/chatbot' },
        { icon: <BarChart2 className="w-6 h-6 text-orange-600" />, bg: 'bg-orange-50', title: 'Performance Analytics', desc: 'Track scores, identify weak areas, and monitor your daily progress.', link: '/dashboard' },
        { icon: <FileText className="w-6 h-6 text-pink-600" />, bg: 'bg-pink-50', title: 'Complete Syllabus', desc: 'Full TG ECET syllabus with topic-wise breakdown for all branches.', link: '/syllabus' },
        { icon: <Brain className="w-6 h-6 text-cyan-600" />, bg: 'bg-cyan-50', title: 'Smart Preparation', desc: 'Structured learning path aligned with official ECET exam pattern.', link: '/register' },
    ];

    const stats = [
        { value: '50+', label: 'Mock Tests', icon: <ClipboardList className="w-5 h-5" /> },
        { value: '5', label: 'Branches', icon: <BookOpen className="w-5 h-5" /> },
        { value: '500+', label: 'Questions', icon: <Target className="w-5 h-5" /> },
        { value: '24/7', label: 'AI Support', icon: <Brain className="w-5 h-5" /> },
    ];

    const branches = [
        { name: 'CSE', full: 'Computer Science', color: 'bg-blue-500', subjects: ['C Programming', 'Data Structures', 'OS', 'DBMS', 'Digital Electronics'] },
        { name: 'ECE', full: 'Electronics & Comm.', color: 'bg-violet-500', subjects: ['Network Theory', 'Digital Electronics', 'Analog Circuits', 'Microprocessors'] },
        { name: 'EEE', full: 'Electrical & Electronics', color: 'bg-yellow-500', subjects: ['Electrical Machines', 'Power Systems', 'Control Systems', 'Circuits'] },
        { name: 'MECH', full: 'Mechanical Engg.', color: 'bg-orange-500', subjects: ['Thermodynamics', 'Fluid Mechanics', 'Strength of Materials', 'Manufacturing'] },
        { name: 'CIVIL', full: 'Civil Engineering', color: 'bg-emerald-500', subjects: ['Surveying', 'Strength of Materials', 'Fluid Mechanics', 'Structural Analysis'] },
    ];

    return (
        <div className="animate-fade-in">
            {/* Hero */}
            <section className="relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-violet-900 text-white">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
                    <div className="absolute bottom-10 right-10 w-96 h-96 bg-violet-300 rounded-full blur-3xl" />
                </div>
                <div className="relative max-w-7xl mx-auto px-4 py-20 md:py-28">
                    <div className="max-w-3xl mx-auto text-center">
                        <div className="inline-flex items-center space-x-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                            <Zap className="w-4 h-4 text-yellow-300" />
                            <span>TG ECET 2025 — Updated Syllabus & PYQ Papers</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6">
                            Crack ECET with<br />
                            <span className="text-yellow-300">AI-Powered</span> Preparation
                        </h1>
                        <p className="text-lg md:text-xl text-primary-100 mb-10 leading-relaxed">
                            Complete ECET preparation platform for diploma students. Branch-wise mock tests, study materials, previous year papers & 24/7 AI doubt solving.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link to="/register" className="px-8 py-4 bg-yellow-400 text-slate-900 font-black rounded-2xl hover:bg-yellow-300 transition shadow-xl text-lg">
                                Start Free Preparation →
                            </Link>
                            <Link to="/mocktests" className="px-8 py-4 bg-white/10 border border-white/30 font-bold rounded-2xl hover:bg-white/20 transition text-lg">
                                Take a Mock Test
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Stats bar */}
                <div className="relative border-t border-white/10 bg-white/5">
                    <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                        {stats.map((s, i) => (
                            <div key={i} className="flex items-center space-x-3 justify-center">
                                <div className="text-primary-300">{s.icon}</div>
                                <div>
                                    <p className="text-2xl font-black text-white">{s.value}</p>
                                    <p className="text-xs text-primary-200 font-medium">{s.label}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Branches */}
            <section className="max-w-7xl mx-auto px-4 py-16">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-black text-slate-900 mb-2">All Branches Covered</h2>
                    <p className="text-slate-500">Select your branch and get personalized preparation content</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    {branches.map((b, i) => (
                        <Link key={i} to="/register" className="bg-white border border-slate-100 rounded-2xl p-5 hover:shadow-lg hover:border-primary-200 transition group">
                            <div className={`w-10 h-10 ${b.color} rounded-xl flex items-center justify-center text-white font-black text-sm mb-3 group-hover:scale-110 transition`}>
                                {b.name}
                            </div>
                            <h3 className="font-bold text-slate-800 text-sm mb-2">{b.full}</h3>
                            <div className="space-y-1">
                                {b.subjects.slice(0, 3).map((s, j) => (
                                    <p key={j} className="text-xs text-slate-500 flex items-center space-x-1">
                                        <CheckCircle className="w-3 h-3 text-green-500 flex-shrink-0" />
                                        <span>{s}</span>
                                    </p>
                                ))}
                                <p className="text-xs text-primary-600 font-semibold">+{b.subjects.length - 3} more</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Features */}
            <section className="bg-slate-50 py-16">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-black text-slate-900 mb-2">Everything You Need to Crack ECET</h2>
                        <p className="text-slate-500">One platform. All resources. Zero coaching fees.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((f, i) => (
                            <Link key={i} to={f.link} className="bg-white p-6 rounded-2xl border border-slate-100 hover:shadow-lg hover:border-primary-200 transition group">
                                <div className={`${f.bg} w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition`}>
                                    {f.icon}
                                </div>
                                <h3 className="font-bold text-slate-900 mb-2">{f.title}</h3>
                                <p className="text-sm text-slate-500 leading-relaxed mb-3">{f.desc}</p>
                                <span className="text-primary-600 text-sm font-semibold flex items-center space-x-1 group-hover:translate-x-1 transition">
                                    <span>Explore</span><ArrowRight className="w-4 h-4" />
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="max-w-7xl mx-auto px-4 py-16">
                <div className="bg-gradient-to-r from-primary-600 to-violet-600 rounded-3xl p-10 md:p-16 text-white text-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl" />
                    </div>
                    <div className="relative">
                        <Trophy className="w-12 h-12 text-yellow-300 mx-auto mb-4" />
                        <h2 className="text-3xl md:text-4xl font-black mb-4">Ready to Crack ECET 2025?</h2>
                        <p className="text-primary-100 mb-8 text-lg">Join thousands of diploma students preparing smarter with ECET Master.</p>
                        <Link to="/register" className="inline-block px-10 py-4 bg-white text-primary-700 font-black rounded-2xl hover:bg-yellow-50 transition shadow-xl text-lg">
                            Create Free Account →
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
