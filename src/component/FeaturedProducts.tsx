import { useQuery } from "@tanstack/react-query";
// import { fetchProducts } from "../api/products";
import { fetchCategoryProducts } from "../api/products";
import ProductCard from "./ProductCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const FeaturedProducts = () => {
    const { data: products = [], isLoading, isError} = useQuery({
        queryKey: ["featured-products"],
        queryFn: () => fetchCategoryProducts("women's clothing"),
    });
    if (isLoading) return <p className="loading">Loading Products...</p>;
    if (isError) return <p className="error">No Product Found</p>;
    return (
        <section className="featured-products">
        <h2>Featured Products</h2>

        <p className="featured-subtitle">
            Explore our most popular products picked just for you.
        </p>
        <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={30}
        breakpoints={{
        320: {
            slidesPerView: 1,
        },
        576: {
            slidesPerView: 2,
        },
        768: {
            slidesPerView: 3,
        },
        1200: {
            slidesPerView: 4,
        },
        }}
        >
        {products.map((product) => (
            <SwiperSlide key={product.id}>
            <ProductCard
            product={product}
            home={true}
            />
            </SwiperSlide>
        ))}
        </Swiper>
        </section>
    )
}
export default FeaturedProducts;