export interface Product {
    id: string;
    name: string;
    price: number;
    badge?: string;
    description: string;
    image: string;
}

export const products: Product[] = [
    {
        id: "van-gogh",
        name: "The Van Gogh Tribute",
        price: 4000,
        badge: "Premium Art",
        description: "Swirling stars and cypress trees hand-painted in impressionist strokes.",
        image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=800&auto=format&fit=crop", // Artistic Sneaker
    },
    {
        id: "cosmic-voyager",
        name: "Cosmic Voyager",
        price: 4000,
        badge: "Bestseller",
        description: "Deep nebulas, sparkling stars, and cosmic dust in violet hues.",
        image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800&auto=format&fit=crop", // Purple/Galaxy vibe
    },
    {
        id: "urban-graffiti",
        name: "Urban Graffiti",
        price: 4000,
        badge: "Street Style",
        description: "Bold tags, splash effects, and vibrant neon street style.",
        image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=800&auto=format&fit=crop", // Colorful/Urban
    },
    {
        id: "sakura-bloom",
        name: "Sakura Bloom",
        price: 3500,
        description: "Delicate cherry blossoms drifting on a soft pink breeze.",
        image: "https://images.unsplash.com/photo-1607522370275-f14bc3fae6fa?q=80&w=800&auto=format&fit=crop", // Pink/Floral vibe
    },
    {
        id: "ocean-sunset",
        name: "Ocean Sunset",
        price: 3500,
        description: "A gradient of warm oranges fading into deep ocean blues.",
        image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aef4?q=80&w=800&auto=format&fit=crop", // Orange/Red
    },
    {
        id: "tribal-spirit",
        name: "Tribal Spirit",
        price: 3500,
        description: "Intricate boho geometry with earth tones and Aztec patterns.",
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=800&auto=format&fit=crop", // Patterned
    },
    {
        id: "minimalist-mountain",
        name: "Minimalist Mountain",
        price: 3000,
        description: "Serene mountain peaks in monochrome fog. Simple and sharp.",
        image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?q=80&w=800&auto=format&fit=crop", // White/Clean
    },
    {
        id: "tie-dye-dream",
        name: "Tie-Dye Dream",
        price: 3000,
        description: "Cloud-like blue and white washes for a relaxed summer vibe.",
        image: "https://images.unsplash.com/photo-1597045566677-8cf032ed6634?q=80&w=800&auto=format&fit=crop", // Blue/Tie-dye
    },
    {
        id: "retro-color-block",
        name: "Retro Color Block",
        price: 3000,
        description: "90s nostalgia with bold blocks of primary colors.",
        image: "https://images.unsplash.com/photo-1562183241-b937e95585b6?q=80&w=800&auto=format&fit=crop", // Colorful Nike-ish
    },
    {
        id: "abstract-splash",
        name: "Abstract Splash",
        price: 3000,
        description: "Modern art chaos. Randomized splashes of paint.",
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800&auto=format&fit=crop", // Splatter
    },
];
