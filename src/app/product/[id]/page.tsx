"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getProductById } from "@/services/productService";
import { useCart } from "@/contexts/CartContext";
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Product Not Found
          </h2>
          <p className="text-muted-foreground mb-6">
            The product you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link
            href="/"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-primary-foreground bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ring transition-colors"
          >
            Go Back
          </Link>
        </div>
      </div>
    );
  }

  const remainingStock = getRemainingStock();
  const maxQuantity = Math.min(remainingStock, 10);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 opacity-0 animate-[fadeIn_200ms_ease-out_forwards]">
      <Link
        href="/"
        className="inline-flex items-center text-primary hover:text-primary/80 mb-6 transition-colors"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Back to Products
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-card border border-border rounded-lg shadow-sm overflow-hidden">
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
            <p className="text-sm text-primary font-medium uppercase tracking-wide">
              {product.category}
            </p>
            <h1 className="text-3xl font-bold text-foreground mt-2">
              {product.title}
            </h1>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              {renderStarsWithSize(product.rating.rate, "w-5 h-5")}
              <span className="ml-2 text-muted-foreground">
                {product.rating.rate} ({product.rating.count} reviews)
              </span>
            </div>
          </div>

          <div className="text-3xl font-bold text-foreground">
            ${product.price.toFixed(2)}
          </div>

          <div>
            <h3 className="text-lg font-medium text-foreground mb-2">
              Description
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <label
                htmlFor="quantity"
                className="text-sm font-medium text-foreground"
              >
                Quantity:
              </label>
              <select
                id="quantity"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="border border-input bg-background text-foreground rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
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

            <div className="text-sm text-muted-foreground">
              {getCartQuantity() > 0 && (
                <p>Already in cart: {getCartQuantity()} items</p>
              )}
              <p>Available: {remainingStock} items</p>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={remainingStock === 0}
              className={`w-full py-3 px-6 rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ring ${
                remainingStock === 0
                  ? "bg-muted text-muted-foreground cursor-not-allowed"
                  : "bg-primary text-primary-foreground hover:bg-primary/90"
              }`}
            >
              {remainingStock === 0 ? "Out of Stock" : "Add to Cart"}
            </button>
          </div>

          <div className="border-t border-border pt-6">
            <div className="text-sm text-muted-foreground space-y-2">
              <p>• Free shipping on orders over $50</p>
              <p>• 30-day return policy</p>
              <p>• Secure payment processing</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
