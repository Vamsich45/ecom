import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { fetchUserOrders } from '../utils/firebaseUtils';
import { Package, Calendar, MapPin, ChevronRight, Loader2 } from 'lucide-react';
import Button from '../components/common/Button';
import { Link } from 'react-router-dom';

const Orders = () => {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadOrders = async () => {
            if (user) {
                const data = await fetchUserOrders(user.uid);
                setOrders(data);
            }
            setLoading(false);
        };
        loadOrders();
    }, [user]);

    if (loading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        );
    }

    if (orders.length === 0) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                <div className="bg-slate-50 rounded-2xl p-12 border border-slate-100">
                    <Package className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">No orders yet</h2>
                    <p className="text-slate-600 mb-8">You haven't placed any orders yet. Start shopping to see your orders here!</p>
                    <Link to="/">
                        <Button variant="primary">Explore Products</Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl font-bold text-slate-900 mb-8">Your Orders</h1>

            <div className="space-y-6">
                {orders.map((order) => (
                    <div
                        key={order.id}
                        className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:border-primary/30 transition-colors"
                    >
                        {/* Order Header */}
                        <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex flex-wrap justify-between items-center gap-4">
                            <div className="flex gap-8">
                                <div>
                                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Order Placed</p>
                                    <p className="text-sm font-medium text-slate-900">
                                        {order.createdAt?.toDate().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) || 'Recent'}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Amount</p>
                                    <p className="text-sm font-bold text-slate-900">₹{order.amount.toLocaleString('en-IN')}</p>
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</p>
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                        {order.status}
                                    </span>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Order ID</p>
                                <p className="text-sm font-mono text-slate-600">#{order.id.slice(-8).toUpperCase()}</p>
                            </div>
                        </div>

                        {/* Order Content */}
                        <div className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {/* Items */}
                                <div className="md:col-span-2 space-y-4">
                                    {order.items.map((item, idx) => (
                                        <div key={idx} className="flex gap-4 items-center">
                                            <div className="h-16 w-16 flex-shrink-0 bg-slate-100 rounded-lg overflow-hidden border border-slate-100">
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div className="flex-grow">
                                                <h4 className="text-sm font-semibold text-slate-900">{item.name}</h4>
                                                <p className="text-xs text-slate-500">Qty: {item.quantity}</p>
                                            </div>
                                            <div className="text-sm font-medium text-slate-900">
                                                ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Shipping Info */}
                                <div className="bg-slate-50/50 p-4 rounded-lg border border-slate-100">
                                    <div className="flex items-start gap-3">
                                        <MapPin className="h-5 w-5 text-slate-400 mt-0.5" />
                                        <div>
                                            <h4 className="text-sm font-semibold text-slate-900 mb-1">Shipping Address</h4>
                                            <p className="text-xs text-slate-600 leading-relaxed">
                                                {order.shippingDetails.name}<br />
                                                {order.shippingDetails.address}<br />
                                                {order.shippingDetails.city} - {order.shippingDetails.pincode}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Footer Link */}
                        <div className="px-6 py-3 bg-white border-t border-slate-100 text-right">
                            <Button variant="ghost" size="sm" className="text-primary font-medium hover:bg-blue-50">
                                View Details <ChevronRight className="ml-1 h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Orders;
