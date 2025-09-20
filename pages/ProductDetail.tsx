import React, { useContext } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ProductContext } from '../contexts/ProductContext';

const StarIcon: React.FC<{ filled: boolean }> = ({ filled }) => (
  <svg className={`w-5 h-5 ${filled ? 'text-yellow-400' : 'text-gray-600'}`} fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const DetailSection: React.FC<{ title: string; items: string[] }> = ({ title, items }) => (
    <div className="bg-slate-800/40 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
        <div className="flex items-center mb-4">
            <div className="w-1 bg-blue-500 h-6 mr-3 rounded-full"></div>
            <h2 className="text-2xl font-bold">{title}</h2>
        </div>
        <ul className="space-y-3 text-gray-300">
            {items.map((item, index) => (
                <li key={index} className="flex items-start">
                    <span className="text-blue-400 mr-3 mt-1">&#x2022;</span>
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    </div>
);


const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const context = useContext(ProductContext);
  
  if (!context) return <div>Loading...</div>;
  
  const { products } = context;
  const product = products.find(p => p.id === parseInt(id || ''));

  if (!product) {
    return <Navigate to="/" />;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        {product.tag && (
            <div className="inline-block bg-blue-500/20 text-blue-300 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
                {product.tag}
            </div>
        )}
        <h1 className="text-4xl sm:text-5xl font-bold mb-3">{product.title}</h1>
        <p className="text-lg text-gray-400">{product.longDescription}</p>
      </div>

      <DetailSection title="الفصول" items={product.chapters} />
      <DetailSection title="الميزات" items={product.features} />

      {product.reviews.length > 0 && (
        <div className="bg-slate-800/40 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
            <div className="flex items-center mb-6">
                <div className="w-1 bg-blue-500 h-6 mr-3 rounded-full"></div>
                <h2 className="text-2xl font-bold">آراء العملاء</h2>
            </div>
            <div className="space-y-6">
                {product.reviews.map((review, index) => (
                    <div key={index} className="bg-slate-700/50 p-4 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                            <h3 className="font-bold text-white">{review.name} — <span className="text-gray-400">{review.location}</span></h3>
                            <div className="flex">
                                {[...Array(5)].map((_, i) => <StarIcon key={i} filled={i < review.rating} />)}
                            </div>
                        </div>
                        <p className="text-gray-300">{review.text}</p>
                    </div>
                ))}
            </div>
        </div>
      )}
       <div className="text-center pt-6">
          <Link 
            to={`/checkout/${product.id}`}
            className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold text-xl py-4 px-12 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            اشترِ الآن
          </Link>
        </div>
    </div>
  );
};

export default ProductDetail;
