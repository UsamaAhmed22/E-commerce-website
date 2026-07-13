interface Product {
    id: number;
    title: string;
    price: number;
    category: string;
    image: string;
    description?: string;
    rating: {
        rate: number;
        count: number;
    }
}
const CLOTHING_CATEGORIES: string[] = ["men's clothing" , "women's clothing"]
const DISCOUNTS: Record<number, number> = {
    1: 40, 3: 50, 5: 60, 7: 40, 9: 50,
    11: 30, 13: 60, 15: 40, 17: 50, 19: 30
}
const SIZE_AVAILABILITY: Record<number, string[]> = {
    1: ["L", "XL"],
    3: ["M", "L"],
    15: ["S", "XL"],
    17: ["L"],
    19:[],
}
export const getAvailableSizes = (product?: Product): string[] => {
    return SIZE_AVAILABILITY[product?.id ?? -1] || ["S", "M", "L", "XL"];
};

export const isProductClothing = (product?: Product): boolean => 
    CLOTHING_CATEGORIES.includes(product?.category ?? "");

export const isProductOutOfStock = (product?: Product): boolean => 
{
    const availableSizes = getAvailableSizes(product)
    const isClothing = isProductClothing(product);

    if (!isClothing) return false;

    return availableSizes.length === 0;
}
export const getProductDiscount = (product?: Product): number => 
    DISCOUNTS[product?.id ?? -1] || 0;

export const getDiscountedPrice = (product?: Product): number | null => {
    if (!product) return null;
    const discount = getProductDiscount(product);
    if (!discount) return null;
    return Number (
        (product.price * (1 - discount / 100 )).toFixed(2))
}

export const buildCartProduct = (
    product: Product, 
    isClothing: boolean, 
    selectedSize: string): Product & { size?: string} => {
    return isClothing ? { ...product, size: selectedSize } : product;
}
