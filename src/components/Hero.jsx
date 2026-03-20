import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import './Hero.css';

const quotes = [
    "Threads that connect souls through digital space.",
    "The future is woven in the patterns we wear today.",
    "A symphony of silicon and silk for the next era.",
    "Redefining existence through premium textures."
];

export default function Hero() {
    // Assuming activeQuote is managed by useState and useEffect in a real component
    // For this exercise, we'll just use a placeholder or the first quote
    const activeQuote = quotes[0];

    return (
        <section className="hero-section">
            <div className="hero-bg-accent" />

            <div className="container hero-content-v2">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="hero-story-group"
                >
                    <p className="hero-brand-since">LEGACY IN THREADS — EST. 2026</p>

                    <h1 className="hero-main-heading">
                        HOUSE OF <span className="highlight">THREADS</span>
                    </h1>

                    <div className="hero-dynamic-quote">
                        <AnimatePresence mode="wait">
                            <motion.p
                                key={activeQuote}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.5 }}
                            >
                                {activeQuote}
                            </motion.p>
                        </AnimatePresence>
                    </div>

                    <p className="hero-manifesto">
                        We don't just curate garments; we weave experiences.
                        Blending GenZ energy with futuristic elegance to redefine
                        your digital presence through premium physical threads.
                    </p>

                    <div className="hero-stats-mini">
                        <div className="stat-item">
                            <span className="stat-num">60+</span>
                            <span className="stat-label">MASTERPIECES</span>
                        </div>
                        <div className="stat-divider" />
                        <div className="stat-item">
                            <span className="stat-num">BEST</span>
                            <span className="stat-label">QUALITY</span>
                        </div>
                        <div className="stat-divider" />
                        <div className="stat-item">
                            <span className="stat-num">GENZ</span>
                            <span className="stat-label">DNA</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
