"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, MessageCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartSidebar() {
    const { isCartOpen, toggleCart, items, removeFromCart, totalPrice } = useCart();

    const handleCheckout = () => {
        const phoneNumber = "923268923781";
        let message = "Hi Custom Kicks! I want to order:\n";
        items.forEach((item) => {
            message += `- ${item.quantity}x ${item.name} (PKR ${item.price})\n`;
        });
        message += `\nTotal: PKR ${totalPrice}\nPlease confirm.`;

        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleCart}
                        className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm"
                    />

                    {/* Sidebar */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed right-0 top-0 h-full w-full sm:w-96 bg-white shadow-2xl z-[70] p-6 flex flex-col"
                    >
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-2xl font-bold font-sans">Your Cart</h2>
                            <button
                                onClick={toggleCart}
                                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {items.length === 0 ? (
                            <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
                                <p>Your cart is empty.</p>
                                <p className="text-sm">Start adding some art!</p>
                            </div>
                        ) : (
                            <div className="flex-1 overflow-y-auto space-y-4">
                                {items.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                                    >
                                        <div>
                                            <h4 className="font-bold text-gray-800">{item.name}</h4>
                                            <p className="text-sm text-gray-500">
                                                {item.quantity} x PKR {item.price}
                                            </p>
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="text-red-500 hover:text-red-700 p-2"
                                        >
                                            <Trash2 size={20} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}

                        <div className="border-t border-gray-200 mt-6 pt-6">
                            <div className="flex justify-between items-center mb-6 text-xl font-bold">
                                <span>Total:</span>
                                <span>PKR {totalPrice}</span>
                            </div>
                            <button
                                onClick={handleCheckout}
                                disabled={items.length === 0}
                                className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95"
                            >
                                <MessageCircle size={20} />
                                Checkout on WhatsApp
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
