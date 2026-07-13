// import { useSearchParams } from "react-router-dom"
// import { fetchProducts } from "../api/products";
// import { useQuery } from "@tanstack/react-query";
// import useSearch from "../hooks/useSearch";


// const Filters = () => {

//     const { data: products = [], isLoading, isError } = useQuery({
//     queryKey: ["products"],
//     queryFn: fetchProducts
//   });

//     const [ searchParams, setSearchParams ] = useSearchParams();
//     const selectedCategory = searchParams.get("category") || "all";
//     const selectedPrice = searchParams.get("price") || "all";
//     const sortBy = searchParams.get("sort") || "default";
//     const { searchText, setSearchText, filteredProducts } = useSearch(products)
//     const categories = [ "all" , ...new Set(products.map((p) => p.category))];

//     const updateFilter = (key, value) => {
//     const newParams = new URLSearchParams(searchParams);
//     newParams.set(key, value);
//     setSearchParams(newParams);
//   }
//     const resetFilters = () => {
//     setSearchParams({});
//   }
//   const applyFilters = (items) => {
//     let result = items;
//     if(selectedCategory !== "all") {
//       result = result.filter((p) => p.category === selectedCategory);
//     }
//     if (selectedPrice === "0-50") {
//       result = result.filter((p) => p.price <= 50);
//     } else if (selectedPrice === "50-100") {
//       result = result.filter((p) => p.price > 50 && p.price <= 100);
//     } else if (selectedPrice === "100-500") {
//       result = result.filter((p) => p.price > 100 && p.price <= 500);
//     } else if (selectedPrice === "500+") {
//       result = result.filter((p) => p.price > 500);
//     }
//     if (sortBy === "low-high"){
//       result = [...result].sort((a, b) => a.price - b.price);
//     } else if (sortBy === "high-low") {
//       result = [...result].sort((a, b) => b.price - a.price);
//     } else if (sortBy === "rating") {
//       result = [...result].sort((a, b) => b.rating.rate - a.rating.rate);
//     }

//     return result;
//   }
//   const displayProducts = applyFilters(filteredProducts);

//   return (
//     <div className="filter-panel">
//           <h3>Filters</h3>
//           <div className="filter-section">
//             <h4>Category</h4>
//             {categories.map((cat) => (
//               <div key={cat} className="filter-option">
//                 <input 
//                 type="radio"
//                 id={cat}
//                 name="category"
//                 checked={selectedCategory === cat}
//                 onChange={() => updateFilter("category", cat)}
//                 />
//                 <label htmlFor={cat}>
//                   {cat === "all" ? "All" : cat}
//                 </label>
//                 </div>
//             ))}
//           </div>
//           <div className="filter-section">
//             <h4>Price Range</h4>
//             {[
//               { label: "All", value: "all" },
//               { label: "Under $50", value: "0-50" },
//               { label: "$50 - $100", value: "50-100"},
//               { label: "$100 - $500", value: "100-500"},
//               { label: "$500+", value: "500+" },
//             ].map((price) => (
//               <div key={price.value} className="filter-option">
//                 <input
//                 type="radio"
//                 id={price.value}
//                 name="price"
//                 checked={selectedPrice === price.value}
//                 onChange={() => updateFilter("price", price.value)}
//                 />
//                 <label htmlFor={price.value}>{price.label}</label>
//                 </div>
//             ))}
//           </div>
//           <div className="filter-section">
//             <h4>Sort By</h4>
//             {[
//               { label: "Default", value: "default" },
//               { label: "Price: Low to High", value: "low-high" },
//               { label: "Price: High to Low", value: "high-low" },
//               { label: "Top Rated", value: "rating" },
//             ].map((sort) => (
//               <div key={sort.value} className="filter-option">
//                 <input
//                 type="radio"
//                 id={sort.value}
//                 name="sort"
//                 checked={sortBy === sort.value}
//                 onChange={() => updateFilter("sort",sort.value)}
//                 />
//                 <label htmlFor={sort.value}>{sort.label}</label>
//                 </div>
//             ))}
//           </div>
//           <button className="reset-btn"
//           onClick={resetFilters}>
//             Reset Filters
//           </button>
//         </div>

//   )
// }

// export default Filters;