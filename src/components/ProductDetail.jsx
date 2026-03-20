import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ShoppingBag, MessageCircle, Ruler, X } from 'lucide-react';
import './ProductDetail.css';

export default function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const product = products.find(p => p.id === parseInt(id));
    const [currentImg, setCurrentImg] = useState(0);
    const [selectedSize, setSelectedSize] = useState("");
    const [showWhatsAppPopup, setShowWhatsAppPopup] = useState(false);

    useEffect(() => {
        if (!product) navigate('/');
    }, [product, navigate]);

    if (!product) return null;

    const handleWhatsAppBuy = (message) => {
        const phoneNumber = "919131296119";
        const productLink = window.location.href;
        const imageUrl = product.images[0];
        const price = product.price;

        const fullMessage = `🛍️ *Order Inquiry: ${product.name}*\n\n` +
            `"${message}"\n\n` +
            `✨ *Details:*\n` +
            `• *Size:* ${selectedSize}\n` +
            `• *Price:* ₹${price}\n` +
            `• *Image:* ${imageUrl}\n` +
            `• *Product Link:* ${productLink}`;

        window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(fullMessage)}`, '_blank');
    };

    const whatsappMessages = [
        "I want to buy this immediately!",
        "Is this available in other colors?",
        "Can I get a discount on this?",
        "I'm interested in this premium thread."
    ];

    return (
        <section className="product-detail-section">
            <div className="container detail-container">
                {/* Image Gallery */}
                <div className="detail-gallery">
                    <div className="main-image-wrapper">
                        <AnimatePresence mode="wait">
                            <motion.img
                                key={currentImg}
                                src={product.images[currentImg]}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5 }}
                                className="gallery-main-img"
                                onError={(e) => {
                                    e.target.src = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800';
                                }}
                            />
                        </AnimatePresence>

                        <button
                            onClick={() => setCurrentImg(prev => (prev === 0 ? product.images.length - 1 : prev - 1))}
                            className="gallery-nav-btn gallery-nav-prev"
                        >
                            <ChevronLeft size={24} />
                        </button>
                        <button
                            onClick={() => setCurrentImg(prev => (prev === product.images.length - 1 ? 0 : prev + 1))}
                            className="gallery-nav-btn gallery-nav-next"
                        >
                            <ChevronRight size={24} />
                        </button>

                        <div className="gallery-indicators">
                            {product.images.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrentImg(i)}
                                    className={`gallery-dot ${currentImg === i ? 'gallery-dot-active' : ''}`}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="thumbnail-grid">
                        {product.images.map((img, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrentImg(i)}
                                className={`thumbnail-btn ${currentImg === i ? 'thumbnail-btn-active' : ''}`}
                            >
                                <img src={img} className="thumbnail-img" onError={(e) => e.target.src = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=200'} />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Product Info */}
                <div className="detail-info">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <p className="detail-category">
                            {product.category} / {product.gender}
                        </p>
                        <h1 className="detail-title">
                            {product.name}
                        </h1>
                        <p className="detail-price">
                            ₹{product.price.toLocaleString()}
                        </p>

                        <div className="detail-description">
                            {product.description}
                        </div>

                        <div className="size-selection">
                            <div className="size-header">
                                <span className="size-label">Select Size</span>
                                <button className="size-guide-btn">
                                    <Ruler size={14} />
                                    <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Size Guide</span>
                                </button>
                            </div>
                            <div className="size-grid">
                                {product.sizes.map(size => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`size-btn ${selectedSize === size ? 'size-btn-active' : ''}`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="action-buttons">
                            <button
                                onClick={() => {
                                    if (!selectedSize) {
                                        alert("Please select a size to unveil the thread's fit.");
                                        return;
                                    }
                                    setShowWhatsAppPopup(true);
                                }}
                                className="buy-now-btn-v2"
                            >
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="buy-now-inner"
                                >
                                    <MessageCircle size={20} />
                                    <span>BUY NOW</span>
                                </motion.div>
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* WhatsApp Message Choice Popup */}
            <AnimatePresence>
                {showWhatsAppPopup && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="popup-overlay"
                        onClick={() => setShowWhatsAppPopup(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className="popup-content"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="popup-accent" />
                            <button
                                onClick={() => setShowWhatsAppPopup(false)}
                                className="popup-close"
                                aria-label="Close popup"
                            >
                                <X size={24} />
                            </button>

                            <h3 className="popup-title">
                                Secure Your Thread
                            </h3>
                            <p className="popup-desc">
                                Choose a message to send to our admin via WhatsApp to process your order.
                            </p>

                            <div className="message-options">
                                {whatsappMessages.map((msg, i) => (
                                    <button
                                        key={i}
                                        onClick={() => {
                                            handleWhatsAppBuy(msg);
                                            setShowWhatsAppPopup(false);
                                        }}
                                        className="message-btn"
                                    >
                                        <span className="message-text">{msg}</span>
                                        <MessageCircle size={18} className="message-icon" />
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
