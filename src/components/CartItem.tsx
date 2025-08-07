"use client";

import Image from "next/image";
import { CartItem as CartItemType } from "@/types";
import { useCart } from "@/contexts/CartContext";
import { Minus, Plus, Trash2 } from "lucide-react";

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(item.id);
    } else {
      updateQuantity(item.id, Math.min(newQuantity, item.maxStock));
    }
  };

  return (
    <div className="flex items-center space-x-4 py-4 border-b border-border">
      <div className="relative h-20 w-20 flex-shrink-0">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover rounded-md"
          sizes="80px"
        />
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="text-lg font-medium text-foreground truncate">
          {item.title}
        </h3>
        <p className="text-sm text-muted-foreground">
          ${item.price.toFixed(2)} each
        </p>
      </div>

      <div className="flex items-center space-x-2">
        <button
          onClick={() => handleQuantityChange(item.quantity - 1)}
          className="w-8 h-8 rounded-full border border-input bg-background flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent focus:outline-none focus:ring-2 focus:ring-ring transition-colors"
        >
          <Minus className="w-4 h-4" />
        </button>

        <span className="w-12 text-center font-medium text-foreground">
          {item.quantity}
        </span>

        <button
          onClick={() => handleQuantityChange(item.quantity + 1)}
          disabled={item.quantity >= item.maxStock}
          className={`w-8 h-8 rounded-full border bg-background flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-ring transition-colors ${
            item.quantity >= item.maxStock
              ? "border-input text-muted-foreground cursor-not-allowed opacity-50"
              : "border-input text-muted-foreground hover:text-foreground hover:bg-accent"
          }`}
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <div className="text-right">
        <p className="text-lg font-semibold text-foreground">
          ${(item.price * item.quantity).toFixed(2)}
        </p>
        {item.quantity >= item.maxStock && (
          <p className="text-xs text-destructive">Max quantity</p>
        )}
      </div>

      <button
        onClick={() => removeFromCart(item.id)}
        className="p-2 text-destructive hover:text-destructive/80 focus:outline-none focus:ring-2 focus:ring-ring rounded-md transition-colors"
        title="Remove item"
      >
        <Trash2 className="w-5 h-5" />
      </button>
    </div>
  );
}
