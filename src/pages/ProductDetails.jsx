import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, Minus, Plus, ArrowLeft, Loader2 } from 'lucide-react';
import { fetchProductById } from '../utils/firebaseUtils';
import { useCart } from '../context/CartContext';
import Button from '../components/common/Button';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [qty, setQty] = useState(1);

    useEffect(() => {
        const loadProduct = async () => {
            setLoading(true);
            try {
                const data = await fetchProductById(id);
                setProduct(data);
            } catch (error) {
                console.error("Error loading product:", error);
            } finally {
                setLoading(false);
            }
        };
        loadProduct();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Product not found</h2>
                <Button onClick={() => navigate('/')}>Go Back Home</Button>
            </div>
        );
    }

    const handleAddToCart = async () => {
        // Add product based on qty
        for (let i = 0; i < qty; i++) {
            await addToCart(product);
        }
        navigate('/cart');
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Button variant="ghost" onClick={() => navigate(-1)} className="mb-8 pl-0 hover:bg-transparent hover:text-primary">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
            </Button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
                {/* Image Gallery */}
                <div className="rounded-2xl overflow-hidden bg-white shadow-sm border border-slate-200">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Product Info */}
                <div className="flex flex-col">
                    <span className="text-sm font-medium text-primary mb-2">{product.category}</span>
                    <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">{product.name}</h1>

                    <div className="flex items-center mb-6">
                        <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`h-5 w-5 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-slate-300'}`} />
                            ))}
                        </div>
                        <span className="ml-2 text-slate-600">({product.rating} rating)</span>
                    </div>

                    <p className="text-3xl font-bold text-slate-900 mb-8">₹{product.price.toLocaleString('en-IN')}</p>

                    <p className="text-slate-600 mb-8 leading-relaxed">
                        {product.description}
                    </p>

                    <div className="border-t border-slate-200 pt-8 mt-auto">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="text-sm font-medium text-slate-900">Quantity</span>
                            <div className="flex items-center border border-slate-300 rounded-lg">
                                <button
                                    onClick={() => setQty(Math.max(1, qty - 1))}
                                    className="p-2 hover:bg-slate-100 transition-colors"
                                >
                                    <Minus className="h-4 w-4 text-slate-600" />
                                </button>
                                <span className="w-12 text-center font-medium text-slate-900">{qty}</span>
                                <button
                                    onClick={() => setQty(qty + 1)}
                                    className="p-2 hover:bg-slate-100 transition-colors"
                                >
                                    <Plus className="h-4 w-4 text-slate-600" />
                                </button>
                            </div>
                        </div>

                        <Button
                            size="lg"
                            className="w-full sm:w-auto min-w-[200px]"
                            onClick={handleAddToCart}
                        >
                            <ShoppingCart className="mr-2 h-5 w-5" />
                            Add to Cart
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
