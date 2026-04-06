import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, Lock, Mail, Zap, ShoppingCart, Search } from 'lucide-react';
import axios from 'axios';

const HomePage = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [selectedWeights, setSelectedWeights] = useState({});
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    // Check if user is logged in
    useEffect(() => {
        const checkAuth = async () => {
            try {
                await axios.get('http://localhost:5000/api/auth/verifytoken', {
                    withCredentials: true
                });
                setIsLoggedIn(true);
            } catch (_error) {
                setIsLoggedIn(false);
            }
        };

        checkAuth();
    }, []);

    const features = [
        {
            icon: Shield,
            title: 'Secure Authentication',
            description: 'Industry-leading security protocols to protect your account'
        },
        {
            icon: Lock,
            title: 'Encrypted Data',
            description: 'All your data is encrypted and stored securely'
        },
        {
            icon: Mail,
            title: 'Email Verification',
            description: 'Verify your email to ensure account security'
        },
        {
            icon: Zap,
            title: 'Fast & Reliable',
            description: 'Lightning-fast authentication with 99.9% uptime'
        }
    ];

    const products = [
        {
            id: 1,
            name: 'Coffee Beans',
            description: 'Premium arabica coffee beans',
            weights: [
                { weight: '100g', price: '$4.99' },
                { weight: '250g', price: '$10.99' },
                { weight: '500g', price: '$18.99' },
                { weight: '1kg', price: '$32.99' }
            ],
            image: '☕'
        },
        {
            id: 2,
            name: 'Green Tea',
            description: 'Fresh organic green tea',
            weights: [
                { weight: '50g', price: '$5.99' },
                { weight: '100g', price: '$8.99' },
                { weight: '250g', price: '$15.99' },
                { weight: '500g', price: '$28.99' }
            ],
            image: '🍃'
        },
        {
            id: 3,
            name: 'Honey',
            description: 'Pure raw honey',
            weights: [
                { weight: '200g', price: '$6.99' },
                { weight: '500g', price: '$14.99' },
                { weight: '1kg', price: '$25.99' },
                { weight: '2kg', price: '$45.99' }
            ],
            image: '🍯'
        },
        {
            id: 4,
            name: 'Spice Mix',
            description: 'Traditional spice blend',
            weights: [
                { weight: '50g', price: '$3.99' },
                { weight: '100g', price: '$6.99' },
                { weight: '250g', price: '$14.99' },
                { weight: '500g', price: '$25.99' }
            ],
            image: '🌶️'
        },
        {
            id: 5,
            name: 'Almonds',
            description: 'Roasted almonds',
            weights: [
                { weight: '100g', price: '$7.99' },
                { weight: '250g', price: '$16.99' },
                { weight: '500g', price: '$30.99' },
                { weight: '1kg', price: '$55.99' }
            ],
            image: '🥜'
        },
        {
            id: 6,
            name: 'Black Pepper',
            description: 'Ground black pepper',
            weights: [
                { weight: '50g', price: '$2.99' },
                { weight: '100g', price: '$4.99' },
                { weight: '250g', price: '$9.99' },
                { weight: '500g', price: '$17.99' }
            ],
            image: '⚫'
        }
    ];

    const handleSelectWeight = (productId, weight, price) => {
        setSelectedWeights(prev => ({
            ...prev,
            [productId]: { weight, price }
        }));
    };

    const handleAddToCart = async (product) => {
        try {
            // Check if user is logged in
            await axios.get('http://localhost:5000/api/auth/verifytoken', {
                withCredentials: true
            });
        } catch (_error) {
            alert('You need to login first to add products to your cart!');
            navigate('/login');
            return;
        }

        const selectedWeight = selectedWeights[product.id];
        if (!selectedWeight) {
            alert('Please select a weight/size first!');
            return;
        }

        alert(`${product.name} (${selectedWeight.weight}) added to cart!`);
        setSelectedWeights(prev => {
            const updated = { ...prev };
            delete updated[product.id];
            return updated;
        });
    };

    // Filter products based on search
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="w-full"
        >
            {/* Hero Section - Only show when not logged in */}
            {!isLoggedIn ? (
            <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="min-h-screen flex items-center justify-center px-4 pt-20"
            >
                <div className="max-w-4xl mx-auto text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-green-400 via-emerald-500 to-lime-400 text-transparent bg-clip-text"
                    >
                        Welcome to StorHub
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed"
                    >
                        Your trusted platform for premium products with secure authentication. Explore our collection and start shopping today!
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
                    >
                        <Link
                            to="/signup"
                            className="px-8 py-3 bg-gradient-to-r from-green-400 to-emerald-500 text-gray-900 font-bold text-lg rounded-lg hover:shadow-lg hover:shadow-green-500/50 transition-all duration-300"
                        >
                            Get Started
                        </Link>
                        <Link
                            to="/login"
                            className="px-8 py-3 border border-green-400 text-green-400 font-bold text-lg rounded-lg hover:bg-green-400 hover:bg-opacity-10 transition-all duration-300"
                        >
                            Sign In
                        </Link>
                    </motion.div>
                </div>
            </motion.section>
            ) : null}

            {/* Products Section */}
            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="py-20 px-4 bg-gray-800 bg-opacity-30"
            >
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="mb-12"
                    >
                        <h2 className="text-4xl font-bold text-center mb-2 bg-gradient-to-r from-green-400 to-emerald-500 text-transparent bg-clip-text">
                            Featured Products
                        </h2>
                        <p className="text-gray-400 text-center text-lg mb-6">
                            {isLoggedIn ? 'Select weight and add items to your cart!' : 'Browse our premium selection of products. Select weight and add to cart!'}
                        </p>

                        {/* Search Bar */}
                        <div className="max-w-2xl mx-auto mb-8">
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                viewport={{ once: true }}
                                className="relative"
                            >
                                <Search className="absolute left-4 top-3 text-green-400" size={20} />
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-12 pr-4 py-2 bg-gray-800 border border-green-500 border-opacity-30 rounded-lg text-gray-300 placeholder-gray-500 focus:border-opacity-100 focus:outline-none transition"
                                />
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* No Results Message */}
                    {filteredProducts.length === 0 && (
                        <div className="text-center text-gray-400 py-12">
                            <p className="text-lg">No products found matching &quot;{searchTerm}&quot;</p>
                        </div>
                    )}

                    {/* Products Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredProducts.map((product, index) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                viewport={{ once: true }}
                                whileHover={{ y: -5 }}
                                className="bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-lg rounded-lg border border-green-500 border-opacity-20 hover:border-opacity-50 transition overflow-hidden group"
                            >
                                {/* Product Image/Icon */}
                                <div className="h-40 bg-gradient-to-br from-green-500 to-emerald-600 bg-opacity-20 flex items-center justify-center text-6xl group-hover:scale-110 transition duration-300">
                                    {product.image}
                                </div>

                                {/* Product Info */}
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-gray-100 mb-1">
                                        {product.name}
                                    </h3>
                                    <p className="text-sm text-gray-400 mb-4">
                                        {product.description}
                                    </p>

                                    {/* Weights and Prices - Clickable Selection */}
                                    <div className="space-y-2">
                                        <p className="text-xs text-green-400 font-semibold uppercase tracking-wide">
                                            {selectedWeights[product.id] 
                                                ? `Selected: ${selectedWeights[product.id].weight}` 
                                                : 'Select Weight'}
                                        </p>
                                        <div className="grid grid-cols-2 gap-2">
                                            {product.weights.map((item, idx) => (
                                                <motion.button
                                                    key={idx}
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                    onClick={() => handleSelectWeight(product.id, item.weight, item.price)}
                                                    className={`p-2 border border-green-500 rounded transition text-sm font-semibold ${
                                                        selectedWeights[product.id]?.weight === item.weight
                                                            ? 'bg-green-500 bg-opacity-30 border-opacity-100 text-green-300'
                                                            : 'bg-gradient-to-r from-green-500 to-emerald-600 bg-opacity-10 border-opacity-30 hover:border-opacity-100 text-gray-300'
                                                    }`}
                                                >
                                                    <div>{item.weight}</div>
                                                    <div className="text-xs">{item.price}</div>
                                                </motion.button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Add to Cart Button */}
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => handleAddToCart(product)}
                                        className="w-full mt-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-green-500/50 transition enabled:hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        <ShoppingCart className="inline mr-2" size={18} />
                                        Add to Cart
                                    </motion.button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.section>

            {/* Features Section */}
            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="py-20 px-4"
            >
                <div className="max-w-6xl mx-auto">
                    <motion.h2
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-green-400 to-emerald-500 text-transparent bg-clip-text"
                    >
                        Why Choose StorHub?
                    </motion.h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1, duration: 0.5 }}
                                    viewport={{ once: true }}
                                    className="bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-lg rounded-lg p-6 border border-green-500 border-opacity-20 hover:border-opacity-50 transition-all duration-300"
                                >
                                    <Icon className="w-12 h-12 text-green-400 mb-4" />
                                    <h3 className="text-lg font-bold text-gray-100 mb-2">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-400">
                                        {feature.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </motion.section>

            {/* About Section */}
            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="py-20 px-4 bg-gray-800 bg-opacity-30"
            >
                <div className="max-w-4xl mx-auto bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-lg rounded-2xl p-8 border border-green-500 border-opacity-20">
                    <motion.h2
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-3xl font-bold mb-6 text-center bg-gradient-to-r from-green-400 to-emerald-500 text-transparent bg-clip-text"
                    >
                        About StorHub
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-gray-300 text-lg leading-relaxed"
                    >
                        StorHub is a modern e-commerce platform with industry-leading security. We offer premium products with secure authentication and safe transactions. Our mission is to provide you with quality products and a seamless shopping experience. All transactions are protected by our advanced security infrastructure.
                    </motion.p>
                </div>
            </motion.section>

            {/* Call to Action Section */}
            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="py-20 px-4 text-center"
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    {isLoggedIn ? (
                        <>
                            <h2 className="text-3xl font-bold mb-6 text-gray-100">
                                Continue Shopping! 🛒
                            </h2>
                            <p className="text-gray-400 mb-8 text-lg">
                                Browse and add items to your cart. Click on your profile icon in the navbar to manage your account.
                            </p>
                        </>
                    ) : (
                        <>
                            <h2 className="text-3xl font-bold mb-6 text-gray-100">
                                Ready to Start Shopping?
                            </h2>
                            <p className="text-gray-400 mb-8 text-lg">
                                Create an account to add items to your cart and complete your purchase
                            </p>
                            <Link
                                to="/signup"
                                className="inline-block px-8 py-3 bg-gradient-to-r from-green-400 to-emerald-500 text-gray-900 font-bold text-lg rounded-lg hover:shadow-lg hover:shadow-green-500/50 transition-all duration-300"
                            >
                                Create Account Now
                            </Link>
                        </>
                    )}
                </motion.div>
            </motion.section>

            {/* Footer */}
            <footer className="bg-gray-900 bg-opacity-70 backdrop-filter backdrop-blur-lg border-t border-green-500 border-opacity-30 py-8 px-4">
                <div className="max-w-7xl mx-auto text-center text-gray-400">
                    <p>&copy; 2024 StorHub. All rights reserved.</p>
                    <p className="text-sm mt-2">Quality products with secure transactions</p>
                </div>
            </footer>
        </motion.div>
    );
};

export default HomePage;
