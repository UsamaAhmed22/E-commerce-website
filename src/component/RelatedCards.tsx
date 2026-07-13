import { fetchProducts } from "../api/products";
import { useQuery } from "@tanstack/react-query";
import ProductCard from "./ProductCard";
import type { Product  } from "../api/products";

interface RelatedCardsProp {
    category: string;
    currentId: string;
}
const RelatedCards = ({ category, currentId }: RelatedCardsProp) => {
    const { data: allProducts = [], isLoading, isError } = useQuery<Product[]>({
        queryKey: ["products"],
        queryFn: fetchProducts,
    });
    
    if (isLoading) return <p className="loading">Loading...</p>;
    if (isError) return <p className="error">Something went wrong!</p>;

    const relatedProducts = allProducts.filter(
        (p) => p.category === category && p.id !== Number(currentId)
    );
    if (relatedProducts.length === 0) return null;
    return (
        <div className="related-section">
            <h2>You May Also Like</h2>
            <div className="related-grid">
                {relatedProducts.map((item) => (
                    <ProductCard
                    key={item.id}
                    product={item}
                    />
                )
            )}
            </div>
        </div>
    );
};

export default RelatedCards;