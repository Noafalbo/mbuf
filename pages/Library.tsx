import React, { useContext } from 'react';
import ProductCard from '../components/ProductCard';
import { ProductContext } from '../contexts/ProductContext';

const Library: React.FC = () => {
  const context = useContext(ProductContext);

  if (!context) {
    return <div>Loading...</div>;
  }
  const { products } = context;

  return (
    <div className="space-y-10">
      <div className="text-center">
        <div className="inline-block bg-blue-500/20 text-blue-300 text-sm font-semibold px-4 py-1 rounded-full mb-4">
          مكتبة
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold mb-2">اختر كتابك</h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          اضغط على أي كتاب لعرض تفاصيله الكاملة وتجربة الشراء
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Library;
