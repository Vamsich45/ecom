import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import Button from './Button';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <div className="group bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow duration-300">
            <div className="relative aspect-square overflow-hidden bg-slate-100">
                <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
            </div>

            <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                    <div>
                        <p className="text-sm text-slate-500 mb-1">{product.category}</p>
                        <Link to={`/product/${product.id}`}>
                            <h3 className="text-lg font-semibold text-slate-900 hover:text-primary transition-colors line-clamp-1">
                                {product.name}
                            </h3>
                        </Link>
                    </div>
                    <p className="text-lg font-bold text-slate-900">₹{product.price.toLocaleString('en-IN')}</p>
                </div>

                <div className="flex items-center mb-4">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="ml-1 text-sm font-medium text-slate-700">{product.rating}</span>
                </div>

                <div className="flex gap-2">
                    <Link to={`/product/${product.id}`} className="flex-1">
                        <Button variant="secondary" className="w-full text-sm">View Details</Button>
                    </Link>
                    <Button
                        variant="primary"
                        className="flex-shrink-0"
                        onClick={() => addToCart(product)}
                        aria-label="Add to cart"
                    >
                        <ShoppingCart className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
