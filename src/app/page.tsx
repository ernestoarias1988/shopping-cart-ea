"use client";

import { useState, useEffect, useCallback } from "react";
import { getAllProducts, getCategories } from "@/services/productService";
import { useSearch } from "@/contexts/SearchContext";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/types";
import { ChevronRight } from "lucide-react";
import { toast } from "sonner";

export default function Home() {
  const { searchTerm, setSearchTerm } = useSearch();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("title");
  const [showAll, setShowAll] = useState(false);
  const [loading, setLoading] = useState(true);

  // Mostrar todos los productos cuando hay búsqueda
  useEffect(() => {
    if (searchTerm.trim()) {
      setShowAll(true);
    }
  }, [searchTerm]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsData, categoriesData] = await Promise.all([
          getAllProducts(),
          getCategories(),
        ]);
        setProducts(productsData);
        setCategories(["All", ...categoriesData]);
        setFilteredProducts(productsData.slice(0, 3));
      } catch (error) {
        console.error("Error fetching data:", error);
        toast.error("Failed to load products. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const applyFilters = useCallback(() => {
    let filtered = products;

    if (searchTerm.trim() !== "") {
      filtered = filtered.filter(
        (product) =>
          product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory !== "All") {
      filtered = filtered.filter(
        (product) => product.category === selectedCategory
      );
    }

    filtered.sort((a: Product, b: Product) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return b.rating.rate - a.rating.rate;
        case "title":
        default:
          return a.title.localeCompare(b.title);
      }
    });

    if (showAll) {
      setFilteredProducts(filtered);
    } else {
      setFilteredProducts(filtered.slice(0, 3));
    }
  }, [products, searchTerm, selectedCategory, sortBy, showAll]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const handleViewMore = () => {
    setShowAll(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-4">
          {searchTerm
            ? `Search Results for "${searchTerm}"`
            : "Featured Products"}
        </h1>
        <p className="text-lg text-muted-foreground">
          {searchTerm
            ? `Found ${filteredProducts.length} products matching your search`
            : "Discover our most popular items"}
        </p>
      </div>

      {showAll && (
        <div className="bg-card border border-border rounded-lg shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="category"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Category
              </label>
              <select
                id="category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-input bg-background text-foreground rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="sort"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Sort By
              </label>
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2 border border-input bg-background text-foreground rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
              >
                <option value="title">Name (A-Z)</option>
                <option value="price-low">Price (Low to High)</option>
                <option value="price-high">Price (High to Low)</option>
                <option value="rating">Rating (High to Low)</option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {searchTerm && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                Search: &quot;{searchTerm}&quot;
                <button
                  onClick={() => setSearchTerm("")}
                  className="ml-2 text-primary hover:text-primary/80 transition-colors"
                >
                  ×
                </button>
              </span>
            )}
            {selectedCategory !== "All" && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground border border-border">
                Category: {selectedCategory}
                <button
                  onClick={() => setSelectedCategory("All")}
                  className="ml-2 text-secondary-foreground hover:text-secondary-foreground/80 transition-colors"
                >
                  ×
                </button>
              </span>
            )}
          </div>

          <div className="mt-4">
            <p className="text-sm text-muted-foreground">
              Showing {filteredProducts.length} of {products.length} products
            </p>
          </div>
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-lg shadow-md overflow-hidden animate-pulse"
            >
              <div className="h-64 bg-muted"></div>
              <div className="p-4">
                <div className="h-4 bg-muted rounded mb-2"></div>
                <div className="h-4 bg-muted rounded mb-2 w-3/4"></div>
                <div className="h-4 bg-muted rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="grid gap-6 mb-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {filteredProducts.length === 0 && searchTerm && (
            <div className="text-center py-12">
              <h3 className="text-lg font-medium text-foreground mb-2">
                No products found
              </h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search term
              </p>
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All");
                  setSortBy("title");
                }}
                className="text-primary hover:text-primary/80 font-medium transition-colors"
              >
                Clear all filters
              </button>
            </div>
          )}

          {!showAll && filteredProducts.length > 0 && (
            <div className="text-center">
              <button
                onClick={handleViewMore}
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-primary-foreground bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ring transition-colors"
              >
                VIEW MORE
                <ChevronRight className="ml-2 -mr-1 w-5 h-5" />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
