import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cartSlice";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useState } from "react";
import { isProductOutOfStock,
isProductClothing, getDiscountedPrice,
getProductDiscount, buildCartProduct, getAvailableSizes } from "../utils/productUtils";
import OutOfStockBadge from "../shared/OutOfStockBadge";
import SizeSelector from "../shared/SizeSelector";
import RatingStars from "../shared/RatingStars";
import FavButton from "../shared/FavButton";
import { addToCartAPI } from "../api/products";
import { useMutation, useQueryClient } from "@tanstack/react-query";

interface Product {
    id: number;
    title: string;
    price: number;
    category: string;
    image: string;
    rating: {
    rate: number;
    count: number;
  };
}
interface ProductCardProps {
    product: Product;
    home?: boolean;
}
const ProductCard = ({product, home = false}: ProductCardProps) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const queryClient = useQueryClient()
    const { userId } = useSelector((state: any) => state.auth)

    interface CartPayload {
        userId: number;
        date: string;
        products: { productId: number; quantity: number }[];
    }
    const cartMutation = useMutation({
        mutationFn: (cartData: CartPayload) => addToCartAPI(cartData),
        onSuccess: (data) => {
            queryClient.setQueryData(["cart", userId], (oldCart: any) => {
                if (!oldCart) return [data]
                return [...oldCart, data]
            })
        }
    })
    const [selectedSize, setSelectedSize] = useState<string>("");
    const [sizeError, setSizeError] = useState<boolean>(false);

    const {id, title, price,category, image, rating} = product;
    const isClothing = isProductClothing(product)
    const isOutOfStock = isProductOutOfStock(product)
    const discount = getProductDiscount(product);
    const discountedPrice = getDiscountedPrice(product);
    return(
        <div className={`product-card ${isOutOfStock ? "product-out-of-stock": ""}`}
        onClick={() => navigate(`/product/${id}`)}>
            {isOutOfStock && <OutOfStockBadge />}
            {!home && ( <FavButton product={product} />)}
            <img src={image} alt={title} />
            <div className="product-info">
                <h3>{home && title.length > 40
                    ? title.slice(0, 40) + "..." : title}</h3>
                {discount > 0 ? (
                    <div className="price-section">
                    <span className="original-price">${price}</span>
                    <span className="discounted-price">${discountedPrice}</span>
                    <span className="discount-badge">{discount}% OFF</span>
                    </div>
                ) : (
                    <p className="price">${price}</p>
                )}
                {!home && <p className="category">{category}</p>}
                <RatingStars rate={rating.rate} count={rating.count} />
                    { isClothing && (
                        <SizeSelector
                        itemId={id}
                        selectedSize={selectedSize}
                        onSizeSelect={(itemId: number, size: string) => {
                            setSelectedSize(size)
                            setSizeError(false)
                        }}
                        sizeError={sizeError}
                        availableSizes={getAvailableSizes(product)}
                        isOutOfStock={isOutOfStock}
                        />
                    )}
                    <button className={`product-addcart-btn ${isOutOfStock ? "btn-disabled" : ""}`}
                    disabled={isOutOfStock}
                    onClick={(e) => {e.stopPropagation();
                    if (isOutOfStock) return;
                    if (isClothing && !selectedSize){
                        setSizeError(true)
                        toast.error("Please select a size")
                        return;
                    }
                    dispatch(addToCart({
                    product: buildCartProduct(product, isClothing, selectedSize),
                    quantity: 1}));
                    cartMutation.mutate({
                        userId: userId,
                        date: new Date().toISOString(),
                        products: [{ productId: product.id, quantity: 1}]
                    })
                    toast.success("Added to Cart! 🛒")
                    }}>
                    Add to Cart
                </button>
            </div>
        </div>
    )}
 export default ProductCard;    