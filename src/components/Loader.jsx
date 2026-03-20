import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Loader.css';

const quotes = [
    "Threads that connect souls through digital space.",
    "The future is woven in the patterns we wear today.",
    "A symphony of silicon and silk for the next era.",
    "Redefining existence through premium textures.",
    "House of Threads: Your soul's connection."
];

export default function Loader() {
    const [quoteIndex, setQuoteIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setQuoteIndex((prev) => (prev + 1) % quotes.length);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="loader-overlay"
        >
            <div className="loader-glitch-bg" />

            <div className="loader-portal">
                <svg className="loader-svg" viewBox="0 0 100 100">
                    <motion.circle
                        cx="50" cy="50" r="48"
                        stroke="var(--premium-blue)"
                        strokeWidth="0.2"
                        fill="none"
                        initial={{ pathLength: 0, rotate: 0 }}
                        animate={{ pathLength: 1, rotate: 360 }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    />
                    <motion.circle
                        cx="50" cy="50" r="40"
                        stroke="var(--white-20)"
                        strokeWidth="0.1"
                        fill="none"
                        initial={{ pathLength: 0, rotate: 180 }}
                        animate={{ pathLength: 1, rotate: -180 }}
                        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                    />
                </svg>

                <div className="loader-logo-core">
                    <motion.img
                        src="/loader.png"
                        alt="Loading"
                        animate={{
                            scale: [1, 1.05, 1],
                            filter: ["brightness(1) blur(0px)", "brightness(1.5) blur(2px)", "brightness(1) blur(0px)"]
                        }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="loader-img-main"
                    />
                </div>
            </div>

            <div className="loader-text-v3">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={quoteIndex}
                        initial={{ opacity: 0, filter: "blur(10px)" }}
                        animate={{ opacity: 1, filter: "blur(0px)" }}
                        exit={{ opacity: 0, filter: "blur(10px)" }}
                        transition={{ duration: 0.5 }}
                        className="quote-box"
                    >
                        <p className="quote-text-v3">{quotes[quoteIndex]}</p>
                    </motion.div>
                </AnimatePresence>

                <div className="loader-scanner-line" />
                <p className="loader-brand-v3">NEURAL FABRIC</p>
            </div>

            <div className="loader-progress-v3">
                <motion.div
                    className="progress-fill-v3"
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 3, ease: [0.16, 1, 0.3, 1] }}
                />
            </div>
        </motion.div>
    );
}
