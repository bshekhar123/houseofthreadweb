import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ShoppingBag, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

export default function ProductCard({ product, index }) {
    const [added, setAdded] = useState(false);

    const handleAdd = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.8 }}
            className="product-card"
        >
            <Link to={`/product/${product.id}`} style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
                <div className="product-img-container">
                    <img
                        src={product.images[0]}
                        alt={product.name}
                        className="product-img"
                        onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800';
                        }}
                    />

                    {/* Overlay on Hover */}
                    <div className="product-overlay">
                        <div className="hover-icon-box">
                            <ArrowUpRight className="text-premium-blue-deep" size={24} />
                        </div>
                    </div>

                    {/* Tag */}
                    {product.tags?.[0] && (
                        <div className="product-badge">
                            {product.tags[0]}
                        </div>
                    )}

                    {/* Out of Stock Badge */}
                    {!product.inStock && (
                        <div className="out-of-stock-overlay">
                            <p>SOLD OUT</p>
                        </div>
                    )}
                </div>

                <div className="product-info">
                    <p className="product-category">
                        {product.category}
                    </p>
                    <h3 className="product-name">
                        {product.name}
                    </h3>
                    <div className="product-footer">
                        <p className="product-price">
                            ₹{product.price}
                        </p>
                    </div>
                </div>
            </Link>

        </motion.div>
    );
}
