"use client";

import { motion } from "framer-motion";
import { Plus, Check, ShoppingBag, Eye } from "lucide-react";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

export default function ProductGrid() {
    const { addToCart } = useCart();
    const [addedItems, setAddedItems] = useState<{ [key: string]: boolean }>({});

    const handleAdd = (product: any) => {
        addToCart(product);
        setAddedItems(prev => ({ ...prev, [product.id]: true }));
        setTimeout(() => {
            setAddedItems(prev => ({ ...prev, [product.id]: false }));
        }, 2000);
    };

    return (
        <section id="collection" className="py-24 bg-gray-50 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-4 tracking-tighter">THE COLLECTION</h2>
                    <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                        Each pair is a unique canvas. Hand-painted with premium acrylics and sealed for durability.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
                        >
                            {/* Image Container */}
                            <div className="relative h-80 overflow-hidden bg-gray-100">
                                {product.badge && (
                                    <div className="absolute top-4 left-4 z-20 px-4 py-1 bg-black text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-lg">
                                        {product.badge}
                                    </div>
                                )}

                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                                />

                                {/* Hover Overlay */}
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                                    <button
                                        onClick={() => handleAdd(product)}
                                        className="bg-white text-black p-4 rounded-full font-bold hover:scale-110 transition-transform shadow-xl"
                                        title="Add to Cart"
                                    >
                                        {addedItems[product.id] ? <Check size={24} className="text-green-500" /> : <ShoppingBag size={24} />}
                                    </button>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-xl font-black text-gray-900 leading-none">{product.name}</h3>
                                    <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
                                        PKR {product.price.toLocaleString()}
                                    </span>
                                </div>
                                <p className="text-gray-500 text-sm mb-4 line-clamp-2 min-h-[40px]">
                                    {product.description}
                                </p>
                                <button
                                    onClick={() => handleAdd(product)}
                                    className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${addedItems[product.id]
                                            ? "bg-green-500 text-white shadow-green-200"
                                            : "bg-black text-white hover:bg-gray-800 shadow-xl"
                                        }`}
                                >
                                    {addedItems[product.id] ? "Added to Cart" : "Add to Cart"}
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
