import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import './CollectionCarousel.css';

const collections = [
    {
        id: 'winters',
        title: 'ICE COLD THREADS',
        subtitle: 'WINTER 2026',
        image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1200',
        color: '#7dd3fc'
    },
    {
        id: 'summers',
        title: 'SOLAR VIBRATIONS',
        subtitle: 'SUMMER 2026',
        image: '/premium_summer_luxury_fashion_1773398735957.png',
        color: '#fbbf24'
    },
    {
        id: 'fresh',
        title: 'NEON GENESIS',
        subtitle: 'FRESH LOOKS',
        image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=1200',
        color: '#f472b6'
    }
];

export default function CollectionCarousel() {
    const [index, setIndex] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % collections.length);
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    const next = () => setIndex((prev) => (prev + 1) % collections.length);
    const prev = () => setIndex((prev) => (prev - 1 + collections.length) % collections.length);

    return (
        <section className="collection-carousel-section">
            <div className="carousel-container">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="carousel-slide"
                    >
                        <div className="slide-image-container">
                            <img src={collections[index].image} alt={collections[index].title} className="slide-img" />
                            <div className="slide-overlay" />
                        </div>

                        <div className="slide-content">
                            <motion.p
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="slide-subtitle"
                                style={{ color: collections[index].color }}
                            >
                                {collections[index].subtitle}
                            </motion.p>
                            <motion.h2
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.3 }}
                                className="slide-title"
                            >
                                {collections[index].title}
                            </motion.h2>
                            <motion.button
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.4 }}
                                onClick={() => navigate(`/search?q=${collections[index].id}`)}
                                className="slide-btn"
                            >
                                <span>UNVEIL COLLECTION</span>
                                <ArrowRight size={18} />
                            </motion.button>
                        </div>
                    </motion.div>
                </AnimatePresence>

                <div className="carousel-nav">
                    <button onClick={prev} className="carousel-nav-btn"><ChevronLeft /></button>
                    <div className="carousel-pagination">
                        {collections.map((_, i) => (
                            <div
                                key={i}
                                className={`pagination-dot ${i === index ? 'active' : ''}`}
                                onClick={() => setIndex(i)}
                            />
                        ))}
                    </div>
                    <button onClick={next} className="carousel-nav-btn"><ChevronRight /></button>
                </div>
            </div>
        </section>
    );
}
