import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/common/ProductCard';
import Button from '../components/common/Button';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { fetchProducts, migrateProducts } from '../utils/firebaseUtils';

const carouselItems = [
    {
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1600",
        title: "Premium Electronics",
        subtitle: "Upgrade your lifestyle with our latest tech collection."
    },
    {
        image: "https://images.unsplash.com/photo-1441984969733-543500b1ad0b?auto=format&fit=crop&q=80&w=1600",
        title: "Modern Fashion",
        subtitle: "Discover the latest trends in global fashion."
    },
    {
        image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=1600",
        title: "Exclusive Deals",
        subtitle: "Up to 50% off on premium accessories this week."
    }
];

const Home = () => {
    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get('q') || '';
    const [currentSlide, setCurrentSlide] = useState(0);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadProducts = async () => {
            setLoading(true);
            try {
                // Try to migrate (will fail if Firestore isn't created)
                await migrateProducts().catch(err => console.log("Using local fallback..."));

                // Try to fetch from Firestore
                const data = await fetchProducts();
                setProducts(data);
            } catch (error) {
                console.error("Firebase not available, using local data:", error);
                // Fallback is handled inside fetchProducts, but we ensure state is set
                import('../data/products').then(module => setProducts(module.products));
            } finally {
                setLoading(false);
            }
        };
        loadProducts();
    }, []);

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % carouselItems.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % carouselItems.length);
    const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? carouselItems.length - 1 : prev - 1));

    if (loading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="space-y-12 pb-12">
            {/* Hero Carousel Section */}
            <section className="relative h-[400px] sm:h-[500px] bg-slate-900 overflow-hidden mx-4 sm:mx-0 sm:rounded-none rounded-2xl">
                {carouselItems.map((item, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
                    >
                        <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover opacity-50"
                        />
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                            <h1 className="text-4xl sm:text-6xl font-extrabold text-white mb-4 animate-fadeIn">
                                {item.title}
                            </h1>
                            <p className="text-xl sm:text-2xl text-slate-200 max-w-2xl mb-8">
                                {item.subtitle}
                            </p>
                            <Button size="lg" variant="primary" className="shadow-lg hover:scale-105 transition-all">
                                Shop Now
                            </Button>
                        </div>
                    </div>
                ))}

                {/* Carousel Controls */}
                <button
                    onClick={prevSlide}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white transition-colors"
                >
                    <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                    onClick={nextSlide}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white transition-colors"
                >
                    <ChevronRight className="h-6 w-6" />
                </button>

                {/* Dots */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
                    {carouselItems.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={`w-3 h-3 rounded-full transition-colors ${index === currentSlide ? 'bg-primary' : 'bg-white/50'}`}
                        />
                    ))}
                </div>
            </section>

            {/* Product Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-bold text-slate-900">
                        {searchQuery ? `Search Results for "${searchQuery}"` : "Featured Products"}
                    </h2>
                    {!searchQuery && <Button variant="ghost" size="sm">View All</Button>}
                </div>

                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <h3 className="text-xl font-medium text-slate-600">No products found matching your search.</h3>
                        <Button variant="primary" className="mt-4" onClick={() => window.location.href = '/'}>
                            Clear Search
                        </Button>
                    </div>
                )}
            </section>
        </div>
    );
};

export default Home;
