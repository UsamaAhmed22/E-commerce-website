import { useSearchParams } from "react-router-dom";
import ProductList from "../component/ProductList";
import useSearch from "../hooks/useSearch";
import SearchBar from "../component/SearchBar";
import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../api/products";
import { getDiscountedPrice } from "../utils/productUtils";
import type { Product } from "../api/products";

const Product = () => {
  const { data: products = [], isLoading, isError } = useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: fetchProducts
  });
  const [ searchParams, setSearchParams ] = useSearchParams();
  const selectedCategory = searchParams.get("category") || "all";
  const selectedPrice = searchParams.get("price") || "all";
  const sortBy = searchParams.get("sort") || "default";
  const { searchText, setSearchText, filteredProducts } = useSearch(products);

  const categories: string [] = ["all", ...new Set(products.map((p: Product) => p.category))];

  const updateFilter = (key: string, value: string): void => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set(key, value);
    setSearchParams(newParams);
  }
  const resetFilters = (): void => {
    setSearchParams({});
  }
  const applyFilters = (items: Product[]): Product[] => {
    let result = items;
    if(selectedCategory !== "all") {
      result = result.filter((p: Product) => p.category === selectedCategory);
    }
    if (selectedPrice === "0-50") {
      result = result.filter((p: Product) => {
      const price = getDiscountedPrice(p) || p.price; 
      return price <= 50});
    } else if (selectedPrice === "50-100") {
      result = result.filter((p: Product) => {
      const price = getDiscountedPrice(p) || p.price;
      return price > 50 && price <= 100});
    } else if (selectedPrice === "100-500") {
      result = result.filter((p: Product) => {
      const price = getDiscountedPrice(p) || p.price;
      return price > 100 && price <= 500});
    } else if (selectedPrice === "500+") {
      result = result.filter((p: Product) => {
      const price = getDiscountedPrice(p) || p.price;
      return price > 500});
    }
    if (sortBy === "low-high"){
      result = [...result].sort((a: Product, b: Product) => {
      const priceA = getDiscountedPrice(a) || a.price;
      const priceB = getDiscountedPrice(b) || b.price;
      return priceA - priceB;
    });
    } else if (sortBy === "high-low") {
      result = [...result].sort((a: Product, b: Product) => {
      const priceA = getDiscountedPrice(a) || a.price;
      const priceB = getDiscountedPrice(b) || b.price;
      return priceB - priceA;
    });
    } else if (sortBy === "rating") {
      result = [...result].sort((a: Product, b: Product) => b.rating.rate - a.rating.rate);
    }
    return result;
  }
  const displayProducts = applyFilters(filteredProducts);
  if (isLoading) return <p className="loading">Loading Products...</p>;
  if (isError) return <p className="error">No Product Found</p>;

  return (
    <div className="product-page-layout">
        <div className="filter-panel">
          <h3>Filters</h3>
          <div className="filter-section">
            <h4>Category</h4>
            {categories.map((cat: string) => (
              <div key={cat} className="filter-option">
                <input 
                type="radio"
                id={cat}
                name="category"
                checked={selectedCategory === cat}
                onChange={() => updateFilter("category", cat)}
                />
                <label htmlFor={cat}>
                  {cat === "all" ? "All" : cat}
                </label>
                </div>
            ))}
          </div>
          <div className="filter-section">
            <h4>Price Range</h4>
            {[
              { label: "All", value: "all" },
              { label: "Under $50", value: "0-50" },
              { label: "$50 - $100", value: "50-100"},
              { label: "$100 - $500", value: "100-500"},
              { label: "$500+", value: "500+" },
            ].map((price) => (
              <div key={price.value} className="filter-option">
                <input
                type="radio"
                id={price.value}
                name="price"
                checked={selectedPrice === price.value}
                onChange={() => updateFilter("price", price.value)}
                />
                <label htmlFor={price.value}>{price.label}</label>
                </div>
            ))}
          </div>
          <div className="filter-section">
            <h4>Sort By</h4>
            {[
              { label: "Default", value: "default" },
              { label: "Price: Low to High", value: "low-high" },
              { label: "Price: High to Low", value: "high-low" },
              { label: "Top Rated", value: "rating" },
            ].map((sort) => (
              <div key={sort.value} className="filter-option">
                <input
                type="radio"
                id={sort.value}
                name="sort"
                checked={sortBy === sort.value}
                onChange={() => updateFilter("sort",sort.value)}
                />
                <label htmlFor={sort.value}>{sort.label}</label>
                </div>
            ))}
          </div>
          <button className="reset-btn"
          onClick={resetFilters}>
            Reset Filters
          </button>
        </div>
      <div className="products-section"> 
      <SearchBar searchText={searchText} onSearch={setSearchText} />
      {displayProducts.length === 0 ? (
        <div className="no-products">
          <h3>No Products Found!</h3>
          <p>Try changing or resetting your filters</p>
          </div>
      ) : (
        <ProductList products={displayProducts} />
      )}
      </div>
    </div>
  );
};
export default Product;