 import ProductCard from "./ProductCard"
 
const ProductList = ({products}) => {
    return(
        <div className="product-page">
            <ul className="product-grid">
                {products.map((product) => (
                    <ProductCard
                    key={product.id}
                    product={product}
                    />
                ))}
            </ul>
        </div>
    )}
export default ProductList;