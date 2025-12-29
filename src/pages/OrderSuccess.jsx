import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import Button from '../components/common/Button';

const OrderSuccess = () => {
    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
            <CheckCircle className="h-20 w-20 text-green-500 mb-6 animate-bounce" />
            <h1 className="text-3xl font-bold text-slate-900 mb-4">Order Placed Successfully!</h1>
            <p className="text-slate-500 max-w-md mb-8">
                Thank you for your purchase. Your order has been received and will be processed shortly.
            </p>

            <Link to="/">
                <Button variant="primary" size="lg">Continue Shopping</Button>
            </Link>
        </div>
    );
};

export default OrderSuccess;
