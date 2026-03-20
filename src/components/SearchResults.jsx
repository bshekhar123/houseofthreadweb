import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from './ProductCard';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, X, ChevronDown } from 'lucide-react';
import './SearchResults.css';

export default function SearchResults() {
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get('q')?.toLowerCase() || "";
    const [activeFilters, setActiveFilters] = useState({
        price: 'all',
        gender: 'all',
        category: 'all'
    });
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    const filteredResults = useMemo(() => {
        return products.filter(p => {
            const matchesQuery =
                p.name.toLowerCase().includes(query) ||
                p.category.toLowerCase().includes(query) ||
                p.gender.toLowerCase().includes(query) ||
                p.tags.some(t => t.toLowerCase().includes(query)) ||
                // Handle specific synonyms
                (query === 'jeans' && p.tags.some(t => t.toLowerCase() === 'jeans')) ||
                (query === 'tshirts' && p.tags.some(t => t.toLowerCase() === 'tshirt'));

            const matchesPrice =
                activeFilters.price === 'all' ||
                (activeFilters.price === 'under2k' && p.price < 2000) ||
                (activeFilters.price === '2k5k' && p.price >= 2000 && p.price <= 5000) ||
                (activeFilters.price === 'above5k' && p.price > 5000);

            const matchesGender =
                activeFilters.gender === 'all' ||
                p.gender.toLowerCase() === activeFilters.gender;

            const matchesCategory =
                activeFilters.category === 'all' ||
                p.category.toLowerCase() === activeFilters.category.toLowerCase();

            return matchesQuery && matchesPrice && matchesGender && matchesCategory;
        });
    }, [query, activeFilters]);

    const updateFilter = (type, value) => {
        setActiveFilters(prev => ({ ...prev, [type]: value }));
    };

    return (
        <section className="search-results-section">
            <div className="container">
                <div className="search-header-main">
                    <div className="search-info">
                        <p className="search-label">COLLECTIONS SEARCH</p>
                        <h1 className="search-query">"{query || 'All Products'}"</h1>
                        <p className="search-count">{filteredResults.length} ARTIFICAL THREADS FOUND</p>
                    </div>

                    <button
                        className={`filter-toggle-btn ${isFilterOpen ? 'active' : ''}`}
                        onClick={() => setIsFilterOpen(!isFilterOpen)}
                    >
                        <Filter size={18} />
                        <span>FILTERS</span>
                        <motion.div animate={{ rotate: isFilterOpen ? 180 : 0 }}>
                            <ChevronDown size={16} />
                        </motion.div>
                    </button>
                </div>

                <AnimatePresence>
                    {isFilterOpen && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="filter-panel"
                        >
                            <div className="filter-grid">
                                <div className="filter-col">
                                    <h4>PRICE RANGE</h4>
                                    <div className="filter-options">
                                        <button onClick={() => updateFilter('price', 'all')} className={activeFilters.price === 'all' ? 'active' : ''}>ALL PRICES</button>
                                        <button onClick={() => updateFilter('price', 'under2k')} className={activeFilters.price === 'under2k' ? 'active' : ''}>UNDER ₹2,000</button>
                                        <button onClick={() => updateFilter('price', '2k5k')} className={activeFilters.price === '2k5k' ? 'active' : ''}>₹2,000 - ₹5,000</button>
                                        <button onClick={() => updateFilter('price', 'above5k')} className={activeFilters.price === 'above5k' ? 'active' : ''}>ABOVE ₹5,000</button>
                                    </div>
                                </div>
                                <div className="filter-col">
                                    <h4>GENDER</h4>
                                    <div className="filter-options">
                                        <button onClick={() => updateFilter('gender', 'all')} className={activeFilters.gender === 'all' ? 'active' : ''}>ALL</button>
                                        <button onClick={() => updateFilter('gender', 'men')} className={activeFilters.gender === 'men' ? 'active' : ''}>MEN</button>
                                        <button onClick={() => updateFilter('gender', 'women')} className={activeFilters.gender === 'women' ? 'active' : ''}>WOMEN</button>
                                        <button onClick={() => updateFilter('gender', 'unisex')} className={activeFilters.gender === 'unisex' ? 'active' : ''}>UNISEX</button>
                                    </div>
                                </div>
                                <div className="filter-col">
                                    <h4>CATEGORY</h4>
                                    <div className="filter-options">
                                        <button onClick={() => updateFilter('category', 'all')} className={activeFilters.category === 'all' ? 'active' : ''}>ALL</button>
                                        <button onClick={() => updateFilter('category', 'winters')} className={activeFilters.category === 'winters' ? 'active' : ''}>WINTERS</button>
                                        <button onClick={() => updateFilter('category', 'summers')} className={activeFilters.category === 'summers' ? 'active' : ''}>SUMMERS</button>
                                        <button onClick={() => updateFilter('category', 'fresh looks')} className={activeFilters.category === 'fresh looks' ? 'active' : ''}>FRESH LOOKS</button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {filteredResults.length > 0 ? (
                    <div className="results-grid">
                        {filteredResults.map((product, index) => (
                            <ProductCard key={product.id} product={product} index={index} />
                        ))}
                        {filteredResults.length < 5 && (
                            <div className="end-of-results-quote">
                                <p>"{query ? `Nothing more in ${query}` : 'End of the threads'}. Out of Stock."</p>
                            </div>
                        )}
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="empty-search-state"
                    >
                        <h3 className="out-of-stock-title">
                            "{query}" is <span className="font-light">OUT OF STOCK</span>
                        </h3>
                        <p className="empty-search-desc">
                            "The threads of the future are woven today, but these specific ones have vanished."
                        </p>
                        <button
                            onClick={() => window.location.href = '/'}
                            className="explore-btn"
                        >
                            Explore Collections
                        </button>
                    </motion.div>
                )}
            </div>
        </section>
    );
}
