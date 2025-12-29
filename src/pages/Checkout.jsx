import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { saveOrder } from '../utils/firebaseUtils';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

const Checkout = () => {
    const { cartItems, getCartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    // Calculate Totals
    const subtotal = getCartTotal();
    const shipping = subtotal > 0 ? 500 : 0;
    const tax = subtotal * 0.18;
    const grandTotal = subtotal + shipping + tax;

    // Form State
    const [formData, setFormData] = useState({
        name: user?.displayName || '',
        address: '',
        city: '',
        pincode: ''
    });
    const [paymentAmount, setPaymentAmount] = useState('');
    const [error, setError] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);

    // Redirect if empty cart (though protected, logic wise)
    if (cartItems.length === 0) {
        navigate('/cart');
        return null;
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePayment = async (e) => {
        e.preventDefault();
        setError('');
        setIsProcessing(true);

        // Parse input
        const entered = parseFloat(paymentAmount);
        const required = parseFloat(grandTotal.toFixed(2));

        if (Math.abs(entered - required) < 0.1) {
            try {
                // Save Order to Firestore
                await saveOrder(user.uid, {
                    items: cartItems,
                    amount: grandTotal,
                    shippingDetails: formData,
                });

                await clearCart();
                navigate('/order-success');
            } catch (err) {
                console.error("Order Save Error:", err);
                setError("Failed to save order. Please try again.");
                setIsProcessing(false);
            }
        } else {
            setError(`Payment failed. Please enter the exact amount: ${required.toLocaleString('en-IN')}`);
            setIsProcessing(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl font-bold text-slate-900 mb-8">Checkout</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Shipping Form */}
                <div>
                    <h2 className="text-xl font-semibold text-slate-900 mb-6">Shipping Address</h2>
                    <form id="checkout-form" onSubmit={handlePayment} className="space-y-6">
                        <Input
                            label="Full Name"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                        />
                        <Input
                            label="Address"
                            name="address"
                            required
                            value={formData.address}
                            onChange={handleChange}
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="City"
                                name="city"
                                required
                                value={formData.city}
                                onChange={handleChange}
                            />
                            <Input
                                label="Pincode"
                                name="pincode"
                                required
                                value={formData.pincode}
                                onChange={handleChange}
                            />
                        </div>
                    </form>
                </div>

                {/* Payment & Order Summary */}
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 h-fit">
                    <h2 className="text-xl font-semibold text-slate-900 mb-6">Order Summary & Payment</h2>

                    <div className="space-y-3 border-b border-slate-200 pb-4 mb-6">
                        {cartItems.map((item) => (
                            <div key={item.id} className="flex justify-between text-sm">
                                <span className="text-slate-600">{item.name} x {item.quantity}</span>
                                <span className="font-medium">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                            </div>
                        ))}
                    </div>

                    <div className="space-y-3 border-b border-slate-200 pb-4 mb-6">
                        <div className="flex justify-between text-slate-600">
                            <span>Subtotal</span>
                            <span>₹{subtotal.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="flex justify-between text-slate-600">
                            <span>Shipping</span>
                            <span>₹{shipping.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="flex justify-between text-slate-600">
                            <span>GST (18%)</span>
                            <span>₹{tax.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="flex justify-between text-lg font-bold text-slate-900 pt-2">
                            <span>Total Amount</span>
                            <span>₹{grandTotal.toLocaleString('en-IN')}</span>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="font-medium text-slate-900">Payment Simulation</h3>
                        <p className="text-sm text-slate-500">
                            Please enter the exact total amount <strong>({grandTotal.toFixed(2)})</strong> to simulate a successful payment.
                        </p>

                        <Input
                            label="Enter Amount"
                            type="number"
                            step="0.01"
                            required
                            placeholder="0.00"
                            value={paymentAmount}
                            onChange={(e) => setPaymentAmount(e.target.value)}
                            error={error}
                        />

                        <Button
                            type="submit"
                            form="checkout-form"
                            variant="primary"
                            className="w-full mt-4"
                            isLoading={isProcessing}
                        >
                            Pay ₹{grandTotal.toLocaleString('en-IN')}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
