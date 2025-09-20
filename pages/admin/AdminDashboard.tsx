import React, { useContext } from 'react';
import { ProductContext } from '../../contexts/ProductContext';
import { Link } from 'react-router-dom';

const AdminDashboard: React.FC = () => {
  const context = useContext(ProductContext);

  if (!context) {
    return <div>Loading...</div>;
  }
  const { products } = context;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">لوحة القيادة</h1>
        <p className="text-gray-400">مرحباً بك في لوحة تحكم الأدمن. من هنا يمكنك إدارة محتوى موقعك.</p>
      </div>
      
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-slate-700/50">
        <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">الكتب المنشورة ({products.length})</h2>
            <Link to="/admin/add-book" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                + إضافة كتاب جديد
            </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="border-b border-slate-700 text-gray-300">
              <tr>
                <th className="p-3">العنوان</th>
                <th className="p-3">السعر</th>
                <th className="p-3">السعر الأصلي</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b border-slate-800 hover:bg-slate-700/30">
                  <td className="p-3 font-medium">{product.title}</td>
                  <td className="p-3 text-blue-400 font-semibold">${product.price.toFixed(2)}</td>
                  <td className="p-3 text-gray-500 line-through">${product.originalPrice.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
