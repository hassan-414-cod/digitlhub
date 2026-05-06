"use client";

import { useState, useEffect } from "react";
import { ChevronDown, Eye, X, ThumbsUp, ThumbsDown, ShoppingCart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { Cart } from "@/components/Cart";
import Link from "next/link";

interface IconProduct {
  id: number;
  title: string;
  price: string;
  image: string;
  description: string;
}

const iconProducts: IconProduct[] = [
  {
    id: 101,
    title: "Business Icons Set",
    price: "$29",
    image: "https://images.pexels.com/photos/8832724/pexels-photo-8832724.jpeg",
    description: "500+ professional business icons for web and app design.",
  },
  {
    id: 102,
    title: "Social Media Icons",
    price: "$19",
    image: "https://images.pexels.com/photos/6325567/pexels-photo-6325567.jpeg",
    description: "200+ social media platform icons in multiple styles.",
  },
  {
    id: 103,
    title: "UI Controls Pack",
    price: "$24",
    image: "https://images.pexels.com/photos/4062195/pexels-photo-4062195.jpeg",
    description: "400+ UI control and navigation icons for apps.",
  },
  {
    id: 104,
    title: "Nature & Weather",
    price: "$22",
    image: "https://images.pexels.com/photos/2168293/pexels-photo-2168293.jpeg",
    description: "300+ nature and weather-related icons.",
  },
  {
    id: 105,
    title: "E-commerce Icons",
    price: "$26",
    image: "https://images.pexels.com/photos/57690/pexels-photo-57690.jpeg",
    description: "350+ shopping, payment, and e-commerce icons.",
  },
  {
    id: 106,
    title: "Flags & Countries",
    price: "$21",
    image: "https://images.pexels.com/photos/4006615/pexels-photo-4006615.jpeg",
    description: "250+ country flag icons for international apps.",
  },
  {
    id: 107,
    title: "Education Icons",
    price: "$23",
    image: "https://images.pexels.com/photos/8832724/pexels-photo-8832724.jpeg",
    description: "280+ education and learning-related icons.",
  },
  {
    id: 108,
    title: "Healthcare Icons",
    price: "$25",
    image: "https://images.pexels.com/photos/4062195/pexels-photo-4062195.jpeg",
    description: "320+ medical and healthcare service icons.",
  },
];

function IconCard({
  product,
  onPreview,
}: {
  product: IconProduct;
  onPreview: (product: IconProduct) => void;
}) {
  const { addItem } = useCart();
  const [upvotes, setUpvotes] = useState(0);
  const [downvotes, setDownvotes] = useState(0);
  const [userVote, setUserVote] = useState<"up" | "down" | null>(null);

  useEffect(() => {
    setUpvotes(Math.floor(Math.random() * 60) + 15);
    setDownvotes(Math.floor(Math.random() * 15));
  }, []);

  const handleUpvote = () => {
    if (userVote === "up") {
      setUpvotes(upvotes - 1);
      setUserVote(null);
    } else {
      if (userVote === "down") setDownvotes(downvotes - 1);
      setUpvotes(upvotes + 1);
      setUserVote("up");
    }
  };

  const handleDownvote = () => {
    if (userVote === "down") {
      setDownvotes(downvotes - 1);
      setUserVote(null);
    } else {
      if (userVote === "up") setUpvotes(upvotes - 1);
      setDownvotes(downvotes + 1);
      setUserVote("down");
    }
  };

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      title: product.title,
      price: product.price,
    });
  };

  return (
    <div className="group h-full will-change-transform">
      <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg transition-shadow duration-300 group-hover:shadow-2xl h-full flex flex-col">
        {/* Image Container */}
        <div className="relative overflow-hidden bg-gradient-to-br from-emerald-100 to-teal-100 aspect-square will-change-transform">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 will-change-transform"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <button
              onClick={() => onPreview(product)}
              className="transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-300 bg-white text-emerald-700 px-6 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-emerald-50"
            >
              <Eye size={18} />
              Preview
            </button>
          </div>

          {/* Voting Buttons - Bottom Right */}
          <div className="absolute bottom-3 right-3 flex gap-1 bg-white/90 backdrop-blur rounded-lg p-1">
            <button
              onClick={handleUpvote}
              className={`p-2 rounded transition-colors ${
                userVote === "up"
                  ? "bg-emerald-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
              title={`${upvotes} likes`}
            >
              <ThumbsUp size={16} />
            </button>
            <button
              onClick={handleDownvote}
              className={`p-2 rounded transition-colors ${
                userVote === "down"
                  ? "bg-red-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
              title={`${downvotes} dislikes`}
            >
              <ThumbsDown size={16} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-grow">
          <h3 className="text-xl font-bold text-gray-900 mb-2">{product.title}</h3>
          <p className="text-sm text-gray-600 mb-4 flex-grow">{product.description}</p>

          {/* Voting Stats */}
          <div className="flex gap-4 mb-4 text-sm">
            <div className="flex items-center gap-1 text-emerald-600">
              <ThumbsUp size={14} />
              <span className="font-semibold">{upvotes}</span>
            </div>
            <div className="flex items-center gap-1 text-red-600">
              <ThumbsDown size={14} />
              <span className="font-semibold">{downvotes}</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              {product.price}
            </span>
            <button
              onClick={handleAddToCart}
              className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg font-semibold hover:shadow-lg transition-shadow duration-300 will-change-transform flex items-center gap-2"
            >
              <ShoppingCart size={16} />
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function PreviewModal({
  product,
  onClose,
}: {
  product: IconProduct | null;
  onClose: () => void;
}) {
  if (!product) return null;

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      style={{ animation: "fadeIn 0.2s ease-out" }}
    >
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors z-10"
        >
          <X size={24} />
        </button>

        {/* Modal Content */}
        <div className="flex flex-col md:flex-row">
          {/* Image */}
          <div className="md:w-1/2 bg-gradient-to-br from-emerald-100 to-teal-100 aspect-square">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Info */}
          <div className="md:w-1/2 p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {product.title}
              </h2>
              <p className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-6">
                {product.price}
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Features */}
              <div className="mb-8">
                <h3 className="font-bold text-gray-900 mb-3">What's Included:</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-gray-700">
                    <span className="text-emerald-600">✓</span> High resolution icons
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <span className="text-emerald-600">✓</span> Multiple formats (SVG, PNG, PDF)
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <span className="text-emerald-600">✓</span> Unlimited usage
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <span className="text-emerald-600">✓</span> Lifetime updates
                  </li>
                </ul>
              </div>
            </div>

            <button className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg font-bold text-lg hover:shadow-lg transition-shadow duration-300">
              Purchase Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Icons() {
  const { items } = useCart();
  const [selectedProduct, setSelectedProduct] = useState<IconProduct | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 via-yellow-50 to-yellow-100 relative overflow-hidden">
      {/* Animated Background */}
      <div className="dots-background" />

      {/* Navigation */}
      <nav className="sticky top-0 z-30 bg-gradient-to-r from-emerald-700 to-teal-700 shadow-lg border-b-4 border-emerald-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-white rounded-lg flex items-center justify-center shadow-md font-bold text-xl text-emerald-700">
              D
            </div>
            <span className="font-bold text-2xl text-white">
              DigitalHub
            </span>
          </div>

          <div className="hidden md:flex items-center gap-1">
            <Link href="/" className="text-white hover:bg-white/20 px-4 py-2 rounded-lg transition-colors duration-300">
              Products
            </Link>
            <Link href="/icons" className="text-white hover:bg-white/20 px-4 py-2 rounded-lg transition-colors duration-300 bg-white/20">
              Icons
            </Link>
            <a href="#" className="text-white hover:bg-white/20 px-4 py-2 rounded-lg transition-colors duration-300">
              About
            </a>
            <a href="#" className="text-white hover:bg-white/20 px-4 py-2 rounded-lg transition-colors duration-300">
              Contact
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-white hover:bg-white/20 rounded-lg transition-colors duration-300"
            >
              <ShoppingCart size={24} />
              {items.length > 0 && (
                <span className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {items.length}
                </span>
              )}
            </button>
            <button className="px-6 py-2 bg-white text-emerald-700 rounded-lg font-bold hover:shadow-lg transition-all duration-300 hover:bg-emerald-50">
              Sign In
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <section className="py-20 text-center">
            <h1
              className={`text-5xl md:text-7xl font-black mb-6 text-gray-900 ${
                mounted ? "typewriter-text" : ""
              }`}
              style={{
                fontFamily: "'Poppins', 'Segoe UI', sans-serif",
              }}
            >
              Icon Collections
            </h1>

            <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto mb-8 leading-relaxed font-medium">
              Explore our extensive library of professional, high-quality icon sets designed for
              every project and style.
            </p>

            <div className="flex gap-3 justify-center flex-wrap">
              <button className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg font-bold text-lg hover:shadow-xl transition-all duration-300 will-change-transform">
                Browse All Icons
              </button>
              <button className="px-8 py-4 border-2 border-emerald-500 text-emerald-700 rounded-lg font-bold text-lg hover:bg-emerald-50 hover:border-emerald-600 transition-all duration-300">
                View Collections
              </button>
            </div>

            {/* Scroll Indicator */}
            <div className="mt-10 flex justify-center animate-bounce">
              <ChevronDown size={32} className="text-emerald-400" />
            </div>
          </section>

          {/* Gallery Section */}
          <section className="py-12">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-emerald-900">
              Featured Icon Sets
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {iconProducts.map((product) => (
                <IconCard
                  key={product.id}
                  product={product}
                  onPreview={setSelectedProduct}
                />
              ))}
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-12">
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-3xl p-12 md:p-20 text-center shadow-2xl">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Find the Perfect Icons
              </h2>
              <p className="text-xl text-emerald-50 max-w-2xl mx-auto mb-8">
                With thousands of professionally designed icons, you'll find exactly what you need
                for your next project.
              </p>
              <button className="px-10 py-4 bg-white text-emerald-700 rounded-lg font-bold text-lg hover:shadow-xl transition-shadow duration-300 hover:bg-emerald-50">
                Explore All Collections
              </button>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 bg-emerald-900 text-emerald-100 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-emerald-700 font-bold text-lg">
                  D
                </div>
                <span className="font-bold text-xl text-white">DigitalHub</span>
              </div>
              <p className="text-sm">Premium digital products and icons for creators and designers.</p>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Products</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/" className="hover:text-emerald-300 transition-colors">
                    Products
                  </Link>
                </li>
                <li>
                  <Link href="/icons" className="hover:text-emerald-300 transition-colors">
                    Icons
                  </Link>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-300 transition-colors">
                    Collections
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-emerald-300 transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-300 transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-300 transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-emerald-300 transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-300 transition-colors">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-emerald-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-sm">
                &copy; 2024 DigitalHub. All rights reserved.
              </p>
              <div className="flex gap-6 mt-4 md:mt-0">
                <a href="#" className="text-emerald-300 hover:text-white transition-colors">
                  Twitter
                </a>
                <a href="#" className="text-emerald-300 hover:text-white transition-colors">
                  Facebook
                </a>
                <a href="#" className="text-emerald-300 hover:text-white transition-colors">
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Preview Modal */}
      <PreviewModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />

      {/* Shopping Cart */}
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}
