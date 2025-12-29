import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-slate-200 mt-auto">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <Link to="/" className="text-2xl font-bold text-primary">ShopKart</Link>
                        <p className="mt-4 text-slate-500 max-w-xs">
                            Your premium destination for discovering and shopping the best products on the market.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-slate-900 tracking-wider uppercase">Shop</h3>
                        <ul className="mt-4 space-y-4">
                            <li><Link to="/" className="text-base text-slate-500 hover:text-slate-900">New Arrivals</Link></li>
                            <li><Link to="/" className="text-base text-slate-500 hover:text-slate-900">Electronics</Link></li>
                            <li><Link to="/" className="text-base text-slate-500 hover:text-slate-900">Fashion</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-slate-900 tracking-wider uppercase">Support</h3>
                        <ul className="mt-4 space-y-4">
                            <li><a href="#" className="text-base text-slate-500 hover:text-slate-900">Contact Us</a></li>
                            <li><a href="#" className="text-base text-slate-500 hover:text-slate-900">FAQ</a></li>
                            <li><a href="#" className="text-base text-slate-500 hover:text-slate-900">Shipping</a></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-8 border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-base text-slate-400">
                        &copy; {new Date().getFullYear()} ShopKart. All rights reserved.
                    </p>
                    <div className="mt-4 md:mt-0 flex space-x-6">
                        <a href="#" className="text-slate-400 hover:text-slate-500">
                            <span className="sr-only">Facebook</span>
                            {/* Icon placeholder */}
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
