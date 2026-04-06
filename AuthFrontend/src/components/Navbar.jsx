import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, ShoppingCart, LogOut, User, Menu, X } from 'lucide-react';
import axios from 'axios';

const Navbar = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userInfo, setUserInfo] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    // Check if user is logged in
    useEffect(() => {
        const checkAuth = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/auth/verifytoken', {
                    withCredentials: true
                });
                setIsLoggedIn(true);
                setUserInfo(response.data.user);
            } catch (_error) {
                setIsLoggedIn(false);
                setUserInfo(null);
            }
        };

        checkAuth();
    }, [location]);

    const handleLogout = async () => {
        try {
            await axios.post('http://localhost:5000/api/auth/logout', {}, {
                withCredentials: true
            });
            setIsLoggedIn(false);
            setUserInfo(null);
            setIsProfileOpen(false);
            navigate('/');
        } catch (_error) {
            console.error('Logout failed:', _error);
        }
    };

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleSearchSubmit = (e) => {
        if (e.key === 'Enter' && searchTerm.trim()) {
            // Could implement search functionality here
            setSearchTerm('');
        }
    };

    // Close profile when navigating
    useEffect(() => {
        setIsProfileOpen(false);
    }, [location]);

    return (
        <motion.nav
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="fixed top-0 w-full bg-gray-900 bg-opacity-80 backdrop-filter backdrop-blur-lg border-b border-green-500 border-opacity-20 z-50"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link
                        to="/"
                        className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 text-transparent bg-clip-text hover:from-green-300 hover:to-emerald-400 transition"
                    >
                        🛍️ StorHub
                    </Link>

                    {/* Mobile menu button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden text-green-400 hover:text-green-300 transition"
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>

                    {/* Desktop Search Bar - Center */}
                    <div className="hidden md:flex flex-1 mx-8 max-w-md">
                        <div className="relative w-full">
                            <Search className="absolute left-3 top-3 text-green-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={searchTerm}
                                onChange={handleSearch}
                                onKeyPress={handleSearchSubmit}
                                className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-green-500 border-opacity-30 rounded-lg text-gray-300 placeholder-gray-500 focus:border-opacity-100 focus:outline-none transition"
                            />
                        </div>
                    </div>

                    {/* Right side items */}
                    <div className="hidden md:flex items-center gap-6">
                        {isLoggedIn ? (
                            <>
                                {/* Cart Icon */}
                                <Link to="/cart" className="relative group">
                                    <ShoppingCart size={24} className="text-green-400 group-hover:text-green-300 transition cursor-pointer" />
                                </Link>

                                {/* Profile Account Icon */}
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                                    className="relative p-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full hover:shadow-lg hover:shadow-green-500/50 transition"
                                >
                                    <User size={24} />
                                </motion.button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="text-gray-300 hover:text-green-400 font-medium transition-colors duration-300"
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/signup"
                                    className="px-4 py-2 bg-gradient-to-r from-green-400 to-emerald-500 text-gray-900 font-semibold rounded-lg hover:shadow-lg hover:shadow-green-500/50 transition-all duration-300"
                                >
                                    Sign Up
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile profile/cart icons */}
                    {isLoggedIn && (
                        <div className="md:hidden flex items-center gap-3">
                            <Link to="/cart" className="relative">
                                <ShoppingCart size={20} className="text-green-400" />
                            </Link>
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                onClick={() => setIsProfileOpen(!isProfileOpen)}
                                className="p-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full"
                            >
                                <User size={20} />
                            </motion.button>
                        </div>
                    )}
                </div>
            </div>

            {/* Profile Dropdown Menu */}
            <AnimatePresence>
                {isLoggedIn && isProfileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-16 right-4 w-56 bg-gray-800 bg-opacity-95 backdrop-filter backdrop-blur-lg rounded-lg shadow-xl border border-green-500 border-opacity-30 overflow-hidden z-50"
                    >
                        {/* Profile Info */}
                        <div className="p-4 bg-gradient-to-r from-green-500 to-emerald-600 bg-opacity-20 border-b border-green-500 border-opacity-20">
                            <p className="text-sm text-gray-400">Account Details</p>
                            <p className="text-lg font-bold text-white">{userInfo?.name}</p>
                            <p className="text-sm text-gray-400 break-all">{userInfo?.email}</p>
                        </div>

                        {/* Menu Items */}
                        <div className="p-2">
                            <motion.button
                                onClick={() => {
                                    navigate('/dashboard');
                                    setIsProfileOpen(false);
                                }}
                                whileHover={{ backgroundColor: 'rgba(34, 197, 94, 0.1)' }}
                                className="w-full text-left px-4 py-3 text-gray-300 hover:text-green-400 flex items-center gap-3 transition rounded-lg"
                            >
                                <ShoppingCart size={18} />
                                <span>Dashboard</span>
                            </motion.button>

                            <motion.button
                                onClick={() => {
                                    navigate('/cart');
                                    setIsProfileOpen(false);
                                }}
                                whileHover={{ backgroundColor: 'rgba(34, 197, 94, 0.1)' }}
                                className="w-full text-left px-4 py-3 text-gray-300 hover:text-green-400 flex items-center gap-3 transition rounded-lg"
                            >
                                <ShoppingCart size={18} />
                                <span>My Cart</span>
                            </motion.button>

                            <div className="my-2 border-t border-gray-700"></div>

                            <motion.button
                                onClick={handleLogout}
                                whileHover={{ backgroundColor: 'rgba(239, 68, 68, 0.1)' }}
                                className="w-full text-left px-4 py-3 text-red-400 hover:text-red-300 flex items-center gap-3 transition rounded-lg"
                            >
                                <LogOut size={18} />
                                <span>Logout</span>
                            </motion.button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-gray-800 bg-opacity-50 border-t border-green-500 border-opacity-20"
                    >
                        <div className="px-4 py-4 space-y-3">
                            {/* Mobile Search */}
                            <div className="relative">
                                <Search className="absolute left-3 top-3 text-green-400" size={18} />
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    value={searchTerm}
                                    onChange={handleSearch}
                                    onKeyPress={handleSearchSubmit}
                                    className="w-full pl-10 pr-4 py-2 bg-gray-700 border border-green-500 border-opacity-30 rounded-lg text-gray-300 placeholder-gray-500 focus:border-opacity-100 focus:outline-none transition"
                                />
                            </div>

                            {!isLoggedIn ? (
                                <>
                                    <Link
                                        to="/login"
                                        className="block px-3 py-2 text-gray-300 hover:text-green-400 transition"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        Login
                                    </Link>
                                    <Link
                                        to="/signup"
                                        className="block px-3 py-2 text-gray-300 hover:text-green-400 transition"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        Sign Up
                                    </Link>
                                </>
                            ) : (
                                <>
                                    <Link
                                        to="/cart"
                                        className="block px-3 py-2 text-gray-300 hover:text-green-400 transition"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        My Cart
                                    </Link>
                                    <Link
                                        to="/dashboard"
                                        className="block px-3 py-2 text-gray-300 hover:text-green-400 transition"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        Dashboard
                                    </Link>
                                    <button
                                        onClick={() => {
                                            handleLogout();
                                            setIsMobileMenuOpen(false);
                                        }}
                                        className="block w-full text-left px-3 py-2 text-red-400 hover:text-red-300 transition"
                                    >
                                        Logout
                                    </button>
                                </>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
