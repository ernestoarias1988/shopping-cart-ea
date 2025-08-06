"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getProductById } from "@/services/productService";
import { useCart } from "@/contexts/CartContext";
import Header from "@/components/Header";
import ProductDetailSkeleton from "@/components/ProductDetailSkeleton";
import { Product } from "@/types";
import { ArrowLeft } from "lucide-react";
import { renderStarsWithSize } from "@/utils/starUtils";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);
  const { addToCart, cartItems } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        if (id) {
          const productData = await getProductById(Number(id));
          setProduct(productData);
        }
      } catch (error) {
        console.error("Error fetching product:", error);
        setError("Product not found");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
    }
  };

  const getCartQuantity = () => {
    if (!product) return 0;
    const cartItem = cartItems.find((item) => item.id === product.id);
    return cartItem ? cartItem.quantity : 0;
  };

  const getRemainingStock = () => {
    if (!product) return 0;
    const cartQuantity = getCartQuantity();
    return Math.max(0, product.stock - cartQuantity);
  };

  if (loading) {
    return <ProductDetailSkeleton />;
  }

  if (error || !product) {
    return (
      <>
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Product Not Found
            </h2>
            <p className="text-gray-600 mb-6">
              The product you&apos;re looking for doesn&apos;t exist.
            </p>
            <Link
              href="/"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Go Back
            </Link>
          </div>
        </div>
      </>
    );
  }

  const remainingStock = getRemainingStock();
  const maxQuantity = Math.min(remainingStock, 10);

  return (
    <>
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 opacity-0 animate-[fadeIn_200ms_ease-out_forwards]">
        <Link
          href="/"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="aspect-square relative">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-contain p-4"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-sm text-blue-600 font-medium uppercase tracking-wide">
                {product.category}
              </p>
              <h1 className="text-3xl font-bold text-gray-900 mt-2">
                {product.title}
              </h1>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                {renderStarsWithSize(product.rating.rate, "w-5 h-5")}
                <span className="ml-2 text-gray-600">
                  {product.rating.rate} ({product.rating.count} reviews)
                </span>
              </div>
            </div>

            <div className="text-3xl font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </div>

            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Description
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <label
                  htmlFor="quantity"
                  className="text-sm font-medium text-gray-700"
                >
                  Quantity:
                </label>
                <select
                  id="quantity"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={maxQuantity === 0}
                >
                  {Array.from({ length: maxQuantity }, (_, i) => i + 1).map(
                    (num) => (
                      <option key={num} value={num}>
                        {num}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div className="text-sm text-gray-600">
                {getCartQuantity() > 0 && (
                  <p>Already in cart: {getCartQuantity()} items</p>
                )}
                <p>Available: {remainingStock} items</p>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={remainingStock === 0}
                className={`w-full py-3 px-6 rounded-md font-medium text-white transition-colors ${
                  remainingStock === 0
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                }`}
              >
                {remainingStock === 0 ? "Out of Stock" : "Add to Cart"}
              </button>
            </div>

            <div className="border-t pt-6">
              <div className="text-sm text-gray-600 space-y-2">
                <p>• Free shipping on orders over $50</p>
                <p>• 30-day return policy</p>
                <p>• Secure payment processing</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
