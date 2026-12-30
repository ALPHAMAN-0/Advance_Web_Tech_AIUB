// One product. The field names are the same as in the backend entity.
export type Product = {
  id: number;
  name: string;
  description: string | null;
  // The price column is a decimal. A backend can send a decimal as text ("999.99"),
  // so always use Number(product.price) before calculating or formatting.
  price: number;
  stock: number;
  category: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

// The backend wraps its answers. The product data is inside "data".
// One product:  { message, data }
export type ProductResponse = {
  message: string;
  data: Product;
};

// A list:  { message, count, data: [] }
export type ProductListResponse = {
  message: string;
  count: number;
  data: Product[];
};

// What the product form holds while the user types. Inputs always give text.
export type ProductFormValues = {
  name: string;
  description: string;
  price: string;
  stock: string;
  category: string;
  isActive: boolean;
};

// What is sent to the backend for POST and PUT.
// No id, createdAt or updatedAt: the backend does not accept them.
export type ProductPayload = {
  name: string;
  description?: string;
  price: number;
  stock?: number;
  category: string;
  isActive: boolean;
};
