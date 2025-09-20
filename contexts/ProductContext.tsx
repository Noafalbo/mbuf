import React, { createContext, useState, ReactNode } from 'react';
import { Product } from '../types';
import { INITIAL_PRODUCTS } from '../data';

interface ProductContextType {
  products: Product[];
  addProduct: (product: Omit<Product, 'id' | 'reviews'>) => void;
}

export const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);

  const addProduct = (newProductData: Omit<Product, 'id' | 'reviews'>) => {
    const newProduct: Product = {
      ...newProductData,
      id: Date.now(), // Simple unique ID generation
      reviews: [], // New products start with no reviews
    };
    setProducts(prevProducts => [newProduct, ...prevProducts]);
  };

  return (
    <ProductContext.Provider value={{ products, addProduct }}>
      {children}
    </ProductContext.Provider>
  );
};
