"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { useCart } from "@/contexts/CartContext";
import { useState } from "react";
import { getSimulatedStock } from "@/services/productService";
import { Minus, Plus } from "lucide-react";
import { renderStars } from "@/utils/starUtils";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, items } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [stock] = useState(() => getSimulatedStock(product.id));

  const cartItem = items.find((item) => item.id === product.id);
  const availableStock = stock - (cartItem?.quantity || 0);

  const handleAddToCart = async () => {
    if (availableStock >= quantity) {
      setIsAdding(true);
      addToCart(product, quantity);
      setQuantity(1);

      setTimeout(() => {
        setIsAdding(false);
      }, 500);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-64 bg-gray-100">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {stock < 10 && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-medium">
            Low Stock
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4">
        <div className="mb-2">
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
            {product.category}
          </span>
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          <Link
            href={`/product/${product.id}`}
            className="hover:text-blue-600 transition-colors"
          >
            {product.title}
          </Link>
        </h3>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="flex items-center">
            {renderStars(product.rating.rate)}
          </div>
          <span className="text-sm text-gray-500 ml-2">
            ({product.rating.rate}) • {product.rating.count} reviews
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>
          <span className="text-sm text-gray-500">Stock: {availableStock}</span>
        </div>

        {/* Quantity Selector and Add to Cart */}
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <div className="flex items-center border rounded-md">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-1 text-gray-600 hover:text-gray-900 focus:outline-none flex items-center justify-center"
                disabled={quantity <= 1}
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-3 py-1 border-x text-center min-w-[50px]">
                {quantity}
              </span>
              <button
                onClick={() =>
                  setQuantity(Math.min(availableStock, quantity + 1))
                }
                className="px-3 py-1 text-gray-600 hover:text-gray-900 focus:outline-none flex items-center justify-center"
                disabled={quantity >= availableStock}
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={availableStock === 0 || isAdding}
              className={`flex-1 px-4 py-2 rounded-md font-medium transition-colors ${
                availableStock === 0
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : isAdding
                  ? "bg-blue-400 text-white cursor-not-allowed"
                  : "bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              }`}
            >
              {availableStock === 0
                ? "Out of Stock"
                : isAdding
                ? "Adding..."
                : "Add to Cart"}
            </button>
          </div>

          <Link
            href={`/product/${product.id}`}
            className="block w-full text-center px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-colors"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
