"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ProductGrid from "@/components/ProductGrid";
import DesignLab from "@/components/DesignLab";
import Team from "@/components/Team";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import CartSidebar from "@/components/CartSidebar";
import { CartProvider } from "@/context/CartContext";

export default function Home() {
    return (
        <CartProvider>
            <main className="min-h-screen bg-[rgb(var(--background))] overflow-x-hidden selection:bg-purple-200 selection:text-black">
                <Navbar />
                <CartSidebar />
                <Hero />
                <About />
                <ProductGrid />
                <DesignLab />
                <Team />
                <Footer />
                <FloatingWhatsApp />
            </main>
        </CartProvider>
    );
}
