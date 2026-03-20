import { useParams } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from './ProductCard';
import { motion } from 'framer-motion';
import './ProductGrid.css';

export default function ProductGrid({ limit, title }) {
    const { cat } = useParams();

    let filteredProducts = cat
        ? products.filter(p => p.category.toLowerCase().includes(cat.toLowerCase()) || p.gender.toLowerCase() === cat.toLowerCase())
        : products;

    if (limit) {
        filteredProducts = filteredProducts.slice(0, limit);
    }

    return (
        <section className="product-grid-section">
            <div className="container">
                <div className="grid-header">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="grid-title-group"
                    >
                        <h2>
                            {title || (cat ? cat.replace('-', ' ') : 'Our Collections')}
                        </h2>
                        <p>
                            Showing {filteredProducts.length} Premium Pieces
                        </p>
                    </motion.div>

                    <div className="hidden md-flex gap-8 text-xs tracking-widest uppercase font-outfit">
                        <button className="nav-action-btn">Sort by Price</button>
                        <button className="nav-action-btn" style={{ textDecoration: 'underline', textUnderlineOffset: '8px', textDecorationColor: 'var(--premium-blue)' }}>Newest First</button>
                    </div>
                </div>

                {filteredProducts.length > 0 ? (
                    <div className="grid-wrapper">
                        {filteredProducts.map((product, index) => (
                            <ProductCard key={product.id} product={product} index={index} />
                        ))}
                    </div>
                ) : (
                    <div className="no-products">
                        <h3>
                            No threads found in this collection.
                        </h3>
                        <p>Our artisans are weaving something new soon.</p>
                    </div>
                )}
            </div>
        </section>
    );
}
