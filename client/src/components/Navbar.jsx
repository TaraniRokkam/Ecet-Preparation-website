import { useState, useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { BookOpen, LayoutDashboard, FileText, ClipboardList, MessageSquare, LogOut, Menu, X, ChevronDown, Zap } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const [open, setOpen] = useState(false);

    const handleLogout = () => { logout(); navigate('/'); setOpen(false); };
    const isActive = (path) => location.pathname === path;

    const navLinks = [
        { to: '/syllabus', label: 'Syllabus', icon: <BookOpen className="w-4 h-4" /> },
        { to: '/materials', label: 'Materials', icon: <FileText className="w-4 h-4" /> },
        { to: '/mocktests', label: 'Mock Tests', icon: <ClipboardList className="w-4 h-4" /> },
        { to: '/chatbot', label: 'AI Tutor', icon: <MessageSquare className="w-4 h-4" /> },
    ];

    return (
        <nav className="bg-white border-b border-slate-100 sticky top-0 z-50 shadow-sm">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 flex-shrink-0">
                        <div className="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center shadow-md">
                            <Zap className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <span className="text-lg font-black text-slate-900">ECET</span>
                            <span className="text-lg font-black text-primary-600">Master</span>
                        </div>
                    </Link>

                    {/* Desktop nav */}
                    <div className="hidden md:flex items-center space-x-1">
                        {navLinks.map(l => (
                            <Link key={l.to} to={l.to}
                                className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition ${isActive(l.to) ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}>
                                {l.icon}<span>{l.label}</span>
                            </Link>
                        ))}
                    </div>

                    {/* Right side */}
                    <div className="hidden md:flex items-center space-x-3">
                        {user ? (
                            <>
                                <Link to="/dashboard" className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition ${isActive('/dashboard') ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50'}`}>
                                    <LayoutDashboard className="w-4 h-4" /><span>Dashboard</span>
                                </Link>
                                <div className="flex items-center space-x-2 pl-3 border-l border-slate-100">
                                    <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white text-sm font-black">
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div className="text-sm">
                                        <p className="font-bold text-slate-800 leading-none">{user.name.split(' ')[0]}</p>
                                        <p className="text-xs text-primary-600 font-semibold">{user.branch}</p>
                                    </div>
                                    <button onClick={handleLogout} className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition" title="Logout">
                                        <LogOut className="w-4 h-4" />
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center space-x-2">
                                <Link to="/login" className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition">Login</Link>
                                <Link to="/register" className="px-4 py-2 bg-primary-600 text-white text-sm font-bold rounded-xl hover:bg-primary-700 transition shadow-sm">Get Started</Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <button onClick={() => setOpen(!open)} className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-50">
                        {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {open && (
                <div className="md:hidden border-t border-slate-100 bg-white px-4 py-3 space-y-1">
                    {navLinks.map(l => (
                        <Link key={l.to} to={l.to} onClick={() => setOpen(false)}
                            className={`flex items-center space-x-2 px-3 py-2.5 rounded-xl text-sm font-semibold transition ${isActive(l.to) ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50'}`}>
                            {l.icon}<span>{l.label}</span>
                        </Link>
                    ))}
                    {user ? (
                        <>
                            <Link to="/dashboard" onClick={() => setOpen(false)} className="flex items-center space-x-2 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50">
                                <LayoutDashboard className="w-4 h-4" /><span>Dashboard</span>
                            </Link>
                            <div className="flex items-center justify-between px-3 py-2 mt-2 border-t border-slate-100">
                                <div className="flex items-center space-x-2">
                                    <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white text-sm font-black">{user.name.charAt(0)}</div>
                                    <div><p className="text-sm font-bold text-slate-800">{user.name}</p><p className="text-xs text-primary-600">{user.branch}</p></div>
                                </div>
                                <button onClick={handleLogout} className="flex items-center space-x-1 text-red-500 text-sm font-semibold">
                                    <LogOut className="w-4 h-4" /><span>Logout</span>
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="flex space-x-2 pt-2 border-t border-slate-100">
                            <Link to="/login" onClick={() => setOpen(false)} className="flex-1 text-center py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700">Login</Link>
                            <Link to="/register" onClick={() => setOpen(false)} className="flex-1 text-center py-2.5 bg-primary-600 text-white rounded-xl text-sm font-bold">Get Started</Link>
                        </div>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
