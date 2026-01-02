import { Instagram, Facebook, Phone } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-black text-white py-12 border-t border-gray-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-center md:text-left">
                    <h2 className="text-2xl font-bold uppercase italic tracking-tighter mb-2">Custom Kicks</h2>
                    <p className="text-gray-500 text-sm">
                        &copy; 2025 Custom Kicks. All rights reserved.
                    </p>
                </div>

                <div className="flex space-x-6">
                    <a
                        href="#"
                        className="text-gray-400 hover:text-[rgb(var(--accent))] transition-colors transform hover:scale-110"
                    >
                        <Instagram size={24} />
                    </a>
                    <a
                        href="#"
                        className="text-gray-400 hover:text-[rgb(var(--accent))] transition-colors transform hover:scale-110"
                    >
                        <Facebook size={24} />
                    </a>
                    <a
                        href="https://wa.me/923268923781"
                        className="text-gray-400 hover:text-[rgb(var(--accent))] transition-colors transform hover:scale-110"
                    >
                        <Phone size={24} />
                    </a>
                </div>
            </div>
        </footer>
    );
}
