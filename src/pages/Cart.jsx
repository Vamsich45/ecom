import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Button from '../components/common/Button';

const Cart = () => {
    const { cartItems, updateQuantity, removeFromCart, getCartTotal } = useCart();
    const navigate = useNavigate();

    const subtotal = getCartTotal();
    const shipping = subtotal > 0 ? 500 : 0;
    const tax = subtotal * 0.18; // 18% GST for India
    const total = subtotal + shipping + tax;

    if (cartItems.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Your Cart is Empty</h2>
                <p className="text-slate-500 mb-8">Looks like you haven't added anything yet.</p>
                <Link to="/">
                    <Button variant="primary">Start Shopping</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl font-bold text-slate-900 mb-8">Shopping Cart</h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Cart Items List */}
                <div className="lg:col-span-8">
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                        <ul className="divide-y divide-slate-200">
                            {cartItems.map((item) => (
                                <li key={item.id} className="p-6 flex flex-col sm:flex-row items-center gap-6">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="h-24 w-24 rounded-lg object-cover bg-slate-100"
                                    />

                                    <div className="flex-1 text-center sm:text-left">
                                        <h3 className="text-lg font-semibold text-slate-900">
                                            <Link to={`/product/${item.id}`} className="hover:text-primary transition-colors">
                                                {item.name}
                                            </Link>
                                        </h3>
                                        <p className="text-slate-500 text-sm mt-1">{item.category}</p>
                                        <p className="text-primary font-bold mt-2">₹{item.price.toLocaleString('en-IN')}</p>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center border border-slate-300 rounded-lg">
                                            <button
                                                onClick={() => updateQuantity(item.id, -1)}
                                                className="p-2 hover:bg-slate-100 transition-colors"
                                                disabled={item.quantity <= 1}
                                            >
                                                <Minus className="h-4 w-4 text-slate-600" />
                                            </button>
                                            <span className="w-10 text-center font-medium text-slate-900">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, 1)}
                                                className="p-2 hover:bg-slate-100 transition-colors"
                                            >
                                                <Plus className="h-4 w-4 text-slate-600" />
                                            </button>
                                        </div>

                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="p-2 text-slate-400 hover:text-red-600 transition-colors"
                                            title="Remove item"
                                        >
                                            <Trash2 className="h-5 w-5" />
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-4">
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                        <h2 className="text-lg font-semibold text-slate-900 mb-4">Order Summary</h2>

                        <div className="space-y-3 text-sm border-b border-slate-200 pb-4 mb-4">
                            <div className="flex justify-between text-slate-600">
                                <span>Subtotal</span>
                                <span>₹{subtotal.toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex justify-between text-slate-600">
                                <span>Shipping Estimate</span>
                                <span>₹{shipping.toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex justify-between text-slate-600">
                                <span>GST (18%)</span>
                                <span>₹{tax.toLocaleString('en-IN')}</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-center mb-6">
                            <span className="text-base font-bold text-slate-900">Order Total</span>
                            <span className="text-xl font-bold text-slate-900">₹{total.toLocaleString('en-IN')}</span>
                        </div>

                        <Button
                            variant="primary"
                            className="w-full py-3 text-base"
                            onClick={() => navigate('/checkout')}
                        >
                            Proceed to Checkout
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Cart;
