import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const DashboardPage = () => {
  const [userInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Sample products with different weights and prices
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

  // Fetch user info
  useEffect(() => {
    const fetchUserInfo = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/auth/verifytoken', {
          withCredentials: true
        });
        setUserInfo(response.data.user);
      } catch (error) {
        console.error('Failed to fetch user info:', error);
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };
    
    fetchUserInfo();
  }, [navigate]);

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full h-screen flex items-center justify-center"
      >
        <div className="text-green-400 text-xl">Loading...</div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-black pt-20"
    >
      {/* Dashboard Header */}
      <motion.section
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="px-4 py-8 bg-gray-800 bg-opacity-30 border-b border-green-500 border-opacity-20"
      >
        <div className="max-w-7xl mx-auto">
          <motion.h1
            className="text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 text-transparent bg-clip-text mb-2"
          >
            Welcome, {userInfo?.name}! 👋
          </motion.h1>
          <p className="text-gray-400">
            Browse and manage your shopping experience
          </p>
        </div>
      </motion.section>

      {/* Products Grid */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="px-4 py-12"
      >
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-3xl font-bold text-center mb-12 text-gray-100"
          >
            Featured Products
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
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

                  {/* Weight Options */}
                  <div className="space-y-2">
                    <p className="text-xs text-green-400 font-semibold uppercase tracking-wide">
                      Available Sizes
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {product.weights.map((item, idx) => (
                        <motion.div
                          key={idx}
                          whileHover={{ scale: 1.05 }}
                          className="p-2 border border-green-500 border-opacity-30 hover:border-opacity-100 rounded transition text-center text-sm font-semibold text-gray-300 hover:text-green-300 hover:bg-green-500 hover:bg-opacity-10"
                        >
                          <div>{item.weight}</div>
                          <div className="text-xs text-green-400">{item.price}</div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Add to Cart Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full mt-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-green-500/50 transition"
                  >
                    🛒 Add to Cart
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="mt-12 bg-gray-900 bg-opacity-70 backdrop-filter backdrop-blur-lg border-t border-green-500 border-opacity-30 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>&copy; 2024 StorHub. All rights reserved.</p>
          <p className="text-sm mt-2">Dashboard • Your shopping hub</p>
        </div>
      </footer>
    </motion.div>
  );
};

export default DashboardPage;
