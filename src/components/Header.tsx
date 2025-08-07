"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/contexts/CartContext";
import { useSearch } from "@/contexts/SearchContext";
import { Home, Search, ShoppingCart, Star } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const { getTotalItems } = useCart();
  const {
    searchTerm,
    setSearchTerm,
    filteredProducts,
    isSearching,
    showSearchResults,
    setShowSearchResults,
  } = useSearch();
  const router = useRouter();
  const totalItems = getTotalItems();
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);
  const [isFocused, setIsFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Sincronizar con el contexto global
  useEffect(() => {
    setLocalSearchTerm(searchTerm);
  }, [searchTerm]);

  // Debounce para búsqueda automática
  useEffect(() => {
    const delayedSearch = setTimeout(() => {
      if (localSearchTerm !== searchTerm) {
        setSearchTerm(localSearchTerm);
      }
    }, 300); // Debounce de 300ms

    return () => clearTimeout(delayedSearch);
  }, [localSearchTerm, searchTerm, setSearchTerm]);

  // Cerrar dropdown cuando se hace click fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setIsFocused(false);
        setShowSearchResults(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setShowSearchResults]);

  const handleSearch = (value: string) => {
    setLocalSearchTerm(value);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (localSearchTerm.trim()) {
      setShowSearchResults(false);
      setIsFocused(false);
      setSearchTerm(localSearchTerm.trim());
    }
  };

  const handleProductClick = (productId: number) => {
    setShowSearchResults(false);
    setIsFocused(false);
    router.push(`/product/${productId}`);
  };

  const handleInputFocus = () => {
    setIsFocused(true);
    if (localSearchTerm.trim() && filteredProducts.length > 0) {
      setShowSearchResults(true);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  return (
    <div className="bg-slate-200 dark:bg-red-200 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <Home className="h-8 w-8 text-gray-900 dark:text-white" />
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              My Shop
            </span>
          </Link>

          <div className="flex-1 max-w-lg mx-8 relative " ref={searchRef}>
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder="Search products..."
                value={localSearchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                onFocus={handleInputFocus}
                className="w-full px-4 py-2 pl-10 pr-4 text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500 dark:text-gray-400" />
            </form>

            {(isFocused || showSearchResults) &&
              filteredProducts.length > 0 && (
                <div className="absolute top-full left-0 right-0 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-xl mt-1 z-50 max-h-96 overflow-y-auto">
                  <div className="p-2">
                    <div className="text-xs text-gray-500 mb-2 px-2">
                      {isSearching
                        ? "Searching..."
                        : `${filteredProducts.length} products found`}
                    </div>
                    {filteredProducts.map((product) => (
                      <button
                        key={product.id}
                        onClick={() => handleProductClick(product.id)}
                        className="w-full text-left p-3 hover:bg-muted rounded-md transition-colors flex items-center space-x-3 group"
                      >
                        <Image
                          src={product.image}
                          alt={product.title}
                          width={40}
                          height={40}
                          className="w-10 h-10 object-contain rounded bg-card flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-sm text-black group-hover:text-primary transition-colors truncate">
                            {product.title}
                          </div>
                          <div className="text-xs text-black capitalize">
                            {product.category}
                          </div>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="text-sm font-semibold text-black">
                              {formatPrice(product.price)}
                            </span>
                            <div className="flex items-center space-x-1">
                              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                              <span className="text-xs text-muted-foreground">
                                {product.rating.rate}
                              </span>
                            </div>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                  {localSearchTerm.trim() && (
                    <div className="border-t border-border p-2">
                      <button
                        onClick={() => {
                          setShowSearchResults(false);
                          setIsFocused(false);
                          setSearchTerm(localSearchTerm.trim());
                        }}
                        className="w-full text-left p-2 hover:bg-muted rounded text-sm text-black hover:text-primary/80 transition-colors"
                      >
                        View all results for &quot;{localSearchTerm}&quot;
                      </button>
                    </div>
                  )}
                </div>
              )}
          </div>

          <div className="flex items-center space-x-2">
            <ThemeToggle />
            <Link
              href="/cart"
              className="relative p-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ShoppingCart className="h-6 w-6 text-black" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-destructive  text-black text-xs rounded-full h-5 w-7 flex items-center justify-center font-medium">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
