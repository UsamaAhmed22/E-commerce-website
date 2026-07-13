export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}
interface User {
  id: number;
  username: string;
  email: string;
  password: string;
}

export interface CartProductItem {
  productId: number;
  quantity: number;
}

export interface Cart {
  id: number;
  userId: number;
  date: string;
  products: CartProductItem[];
}

interface AddToCartPayload {
  userId: number;
  date: string;
  products: CartProductItem[];
}

interface UpdateCartPayload {
  cartId: number;
  products: CartProductItem[];
}
interface LoginFormData {
  username: string;
  password: string;
}
export const fetchProducts = (): Promise<Product[]> =>
  fetch("https://fakestoreapi.com/products").then(r => r.json());

export const fetchProductById = (id: string | number): Promise<Product> =>
  fetch(`https://fakestoreapi.com/products/${id}`).then(r => r.json());

export const fetchCategoryProducts = async (
  category:string): Promise<Product[]> => {
  const response = await fetch (
    `https://fakestoreapi.com/products/category/${category}`
  )
  if (!response.ok) {
    throw new Error("Failed to fetch category products")
  }
  return response.json();
}
export const fetchUsers = async (): Promise<User[]> => {
  const response = await fetch ("https://fakestoreapi.com/users")
  if (!response.ok) throw new Error ("Failed to fetch users")
    return response.json();
}

export const fetchUserCart = async (userId: number | string): Promise<Cart[]> => {
  const response = await fetch(`https://fakestoreapi.com/carts/user/${userId}`)
  if (!response.ok) throw new Error("Failed to fetch cart")
  return response.json()
}

export const addToCartAPI = async (
  cartData: AddToCartPayload): Promise<Cart> => {
  const response = await fetch("https://fakestoreapi.com/carts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(cartData)
  });
  if (!response.ok) throw new Error ("Failed to add to cart")
    return response.json();
};

export const updateCart = async ({ cartId, products }: 
  UpdateCartPayload): Promise<Cart> => {
  const response = await fetch(`https://fakestoreapi.com/carts/${cartId}`, {
    method: "PUT",
    headers: { "Content-Type" : "application/json" },
    body: JSON.stringify({
      userId: 1,
      date: new Date().toISOString(),
      products
    })
  });
  if (!response.ok) throw new Error("Failed to update cart");
  return response.json()
}

export const deleteCart = async (cartId: number): Promise<Cart> => {
  const response = await fetch(`https://fakestoreapi.com/carts/${cartId}`, {
    method: "DELETE"
  });
  if (!response.ok) throw new Error("Failed to delete cart")
  return response.json();
}
export const loginUser = async (credentials: LoginFormData): Promise<{ token: string }> => {
  const response = await fetch("https://fakestoreapi.com/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials)
  });
  if (!response.ok) throw new Error("Login failed");
  return response.json();
};