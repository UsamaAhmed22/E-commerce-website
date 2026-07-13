import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cartSlice";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {fetchProductById } from "../api/products";
import toast from "react-hot-toast";
import RelatedCards from "../component/RelatedCards";
import OutOfStockBadge from "../shared/OutOfStockBadge";
import SizeSelector from "../shared/SizeSelector";
import RatingStars from "../shared/RatingStars";
import FavButton from "../shared/FavButton";
import { isProductOutOfStock, isProductClothing,
getProductDiscount, getDiscountedPrice,
buildCartProduct, getAvailableSizes } from "../utils/productUtils";
import type { Product } from "../api/products";
import type { AppDispatch } from "../store";

const ProductDetail = () => {
  const { id } = useParams<{ id: string}>();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  
  const { data: product, isLoading, isError } = useQuery<Product>({
    queryKey: ["product", id],
    queryFn: () => fetchProductById(id!)
  });
  useEffect (() => {
    setSelectedSize("");
    setSizeError(false);
  },[id]);
  useEffect(() => {
  setSelectedSize("");
  setSizeError(false);
  setQuantity(1);
  }, [id]);
   const [quantity, setQuantity] = useState<number>(1);
   const [selectedSize, setSelectedSize] = useState<string>("");
   const [sizeError, setSizeError] = useState<boolean>(false);
  if (isLoading) return <p className="loading">Loading...</p>;
  if (isError || !product) return <p className="error">No Product Found</p>;
  const isOutOfStock = isProductOutOfStock(product);
  const isClothing = isProductClothing(product);
  const discount = getProductDiscount(product);
  const discountedPrice = getDiscountedPrice(product);
  
  return (
    <div className="product-details">
        <button className="back-btn" onClick={() => navigate(`/product`)}>
          ←
        </button>
      <div className="product-detail-main">
      <div className="product-detail-image">
      <img src={product.image} alt={product.title}/>
      </div>
      <div className="product-detail-info">
        { isOutOfStock && <OutOfStockBadge className="out-of-stock-badge1" />}
        <p className="product-detail-category">{product.category}</p>
      <h2>{product.title}</h2>
      {discount > 0 ? (
        <div className="price-section">
        <span className="original-price">${product.price}</span>
        <span className="discounted-price">${discountedPrice}</span>
        <span className="discount-badge">{discount}% OFF</span>
        </div>
      ) : (
      <p className="product-detail-price">${product.price}</p>
      )}
      <p className="product-detail-description">{product.description}</p>
      <RatingStars rate={product.rating.rate} count={product.rating.count} className="product-detail-rating"/>
      { isClothing && (
        <SizeSelector
        itemId={Number(id)}
        selectedSize={selectedSize}
        onSizeSelect={(itemId, size) => {
          setSelectedSize(size)
          setSizeError(false)
        }}
        sizeError={sizeError}
        availableSizes={getAvailableSizes(product)}
        isOutOfStock={isOutOfStock}
        />
      )}
      <div className="quantity-selector">
        <button
        onClick={() => quantity > 1 && setQuantity(quantity - 1)}>
          -
        </button>
        <span>{quantity}</span>
        <button 
        onClick={() => setQuantity(quantity + 1)}>
          +
        </button>
      </div>
      <div className="both-btn">
      <button 
        className= { `product-detail-btn ${isOutOfStock ? "btn-disabled" : ""}`}
        disabled={isOutOfStock} 
        onClick={() => {
        if (isOutOfStock) return; 
        if ( isClothing && !selectedSize) {
            setSizeError(true);
            toast.error("Please select a size")
            return;
        }
        setSizeError(false);
        dispatch(addToCart({product: buildCartProduct(product, isClothing, selectedSize), quantity}))
        toast.success("Added to Cart! 🛒")
        }}>
        Add to Cart
      </button>
        <FavButton product={product} className="fav-btn-detail" />
          </div>
      </div>
      </div>
      <RelatedCards 
  category={product.category} 
  currentId={id!} 
/>
    </div>
  );
};

export default ProductDetail;