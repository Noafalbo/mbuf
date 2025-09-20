
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link to={`/product/${product.id}`} className="block group">
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 sm:p-6 shadow-lg border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 transform hover:-translate-y-1 h-full flex flex-col">
        <div className="relative overflow-hidden rounded-lg mb-4">
            <img 
                src={product.imageUrl} 
                alt={product.title} 
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" 
            />
            <div className="absolute inset-0 bg-black/20"></div>
        </div>
        <div className="flex-grow flex flex-col">
          <h3 className="text-xl font-bold mb-2 text-white">{product.title}</h3>
          <p className="text-gray-400 mb-4 flex-grow">{product.shortDescription}</p>
          <div className="flex items-center justify-between mt-auto">
            <p className="text-2xl font-bold text-blue-400">${product.price.toFixed(2)}</p>
            <p className="text-lg text-gray-500 line-through">${product.originalPrice.toFixed(2)}</p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
