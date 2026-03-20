import { useState, useEffect, useRef } from 'react';
import { ShoppingBag, Search, Menu, X, ArrowRight, Home, Users, Sparkles, Phone } from 'lucide-react';
import MainLogo from '../assets/images/Main logo.jpg';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
    const location = useLocation();
    // Normalize path to handle potential trailing slashes or index.html
    const currentPath = location.pathname.replace(/\/$/, '') || '/';
    const isHomePage = currentPath === '/';
    const [isScrolled, setIsScrolled] = useState(false);
    const [searchExpanded, setSearchExpanded] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const navigate = useNavigate();
    const searchRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [mobileMenuOpen]);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
            setSearchExpanded(false);
            setSearchQuery("");
        }
    };

    const navLinks = [
        { name: "Home", path: "/", icon: <Home size={20} /> },
        { name: "Men", path: "/category/men", icon: <Users size={20} /> },
        { name: "Women", path: "/category/women", icon: <Users size={20} /> },
        { name: "Fresh Looks", path: "/category/fresh", icon: <Sparkles size={20} /> },
    ];

    return (
        <nav className={`navbar-container ${(!isHomePage || isScrolled || searchExpanded) ? 'navbar-scrolled' : 'navbar-transparent'}`}>
            <div className="container navbar-inner">
                {/* Brand Logo */}
                <Link to="/" className={`nav-logo ${searchExpanded ? 'mobile-hidden' : ''}`}>
                    <span className="brand-text">HOUSE OF THREADS</span>
                </Link>

                {/* Search Bar Container */}
                <div className={`nav-center-bridge ${searchExpanded ? 'expanded' : ''}`}>
                    <AnimatePresence>
                        {searchExpanded && (
                            <motion.form
                                initial={{ width: 0, opacity: 0 }}
                                animate={{ width: '100%', opacity: 1 }}
                                exit={{ width: 0, opacity: 0 }}
                                transition={{ type: "spring", damping: 20, stiffness: 100 }}
                                onSubmit={handleSearch}
                                className="nav-search-form"
                            >
                                <input
                                    autoFocus
                                    type="text"
                                    placeholder="Frozen..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="nav-search-input"
                                />
                                <button type="submit" className="nav-search-inner-btn">
                                    <Search size={18} />
                                </button>
                            </motion.form>
                        )}
                    </AnimatePresence>

                    {/* Desktop Links - Hidden when search is expanded */}
                    <AnimatePresence>
                        {!searchExpanded && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="nav-links"
                            >
                                {navLinks.map((link) => (
                                    <Link key={link.name} to={link.path} className="nav-link">
                                        {link.name}
                                    </Link>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Interaction Icons */}
                <div className="nav-actions">
                    <button
                        onClick={() => setSearchExpanded(!searchExpanded)}
                        className={`nav-action-btn search-toggle ${searchExpanded ? 'active' : ''}`}
                    >
                        {searchExpanded ? <X size={22} /> : <Search size={22} />}
                    </button>

                    <button
                        className="nav-action-btn lg-hidden"
                        onClick={() => setMobileMenuOpen(true)}
                        aria-label="Open Menu"
                    >
                        <Menu size={24} />
                    </button>
                </div>
            </div>

            {/* Mobile Sidebar */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="sidebar-overlay"
                            onClick={() => setMobileMenuOpen(false)}
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="mobile-sidebar"
                        >
                            <div className="sidebar-header">
                                <img src={MainLogo} alt="House of Threads" className="sidebar-logo" />
                                <button onClick={() => setMobileMenuOpen(false)} className="sidebar-close-v4">
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="sidebar-nav">
                                {navLinks.map((link, index) => (
                                    <motion.div
                                        key={link.name}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                    >
                                        <Link
                                            to={link.path}
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="sidebar-link"
                                        >
                                            <span className="link-icon">{link.icon}</span>
                                            <span className="link-text">{link.name}</span>
                                            <ArrowRight size={16} className="link-arrow" />
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="sidebar-footer">
                                <div className="sidebar-contact">
                                    <Phone size={16} />
                                    <a href="https://wa.me/919131296119">+91 91312 96119</a>
                                </div>
                                <p className="sidebar-copyright">© 2026 House of Threads</p>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </nav>
    );
}
