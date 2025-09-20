import React, { useState, useContext } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { ProductContext } from '../contexts/ProductContext';
import CountdownTimer from '../components/CountdownTimer';

const Checkout: React.FC = () => {
  const { id } = useParams();
  const context = useContext(ProductContext);
  const [paymentMethod, setPaymentMethod] = useState('paypal');

  if (!context) {
    return <Navigate to="/" />;
  }

  const { products } = context;
  const product = products.find(p => p.id === parseInt(id || ''));

  if (!product) {
    return <Navigate to="/" />;
  }
  
  const discountPercentage = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div className="max-w-lg mx-auto bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 shadow-2xl border border-slate-700/50">
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
            <img src={product.imageUrl} alt={product.title} className="w-20 h-20 rounded-lg object-cover"/>
            <div>
                <h1 className="text-2xl font-bold">{product.title}</h1>
            </div>
        </div>

        <div className="flex items-center justify-between bg-slate-900/50 p-4 rounded-lg">
            <div className="flex items-baseline space-x-3">
                <span className="text-4xl font-bold text-blue-400">${product.price.toFixed(2)}</span>
                <span className="text-xl text-gray-500 line-through">${product.originalPrice.toFixed(2)}</span>
            </div>
            <div className="bg-blue-500/20 text-blue-300 text-sm font-semibold px-3 py-1 rounded-full">
                وفر -{discountPercentage}%
            </div>
        </div>

        <div className="relative">
            <input type="text" placeholder="أدخل كود الخصم (اختياري)" className="w-full bg-slate-700/50 border border-slate-600 rounded-lg py-3 px-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
            <button className="absolute left-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold px-4 py-2 rounded-md hover:opacity-90 transition-opacity">
                تطبيق
            </button>
        </div>

        <div>
            <p className="text-center text-gray-400 mb-2">العرض ينتهي خلال:</p>
            <CountdownTimer />
        </div>

        <div className="space-y-3">
            <label className={`flex items-center justify-between p-4 rounded-lg cursor-pointer transition-all ${paymentMethod === 'sham' ? 'bg-blue-500/30 border-blue-500' : 'bg-slate-700/50 border-slate-600'} border`}>
                <span className="font-semibold">شام كاش</span>
                <input type="radio" name="payment" value="sham" checked={paymentMethod === 'sham'} onChange={(e) => setPaymentMethod(e.target.value)} className="form-radio h-5 w-5 text-blue-500 bg-slate-800 border-slate-600 focus:ring-blue-500" />
            </label>
             <label className={`flex items-center justify-between p-4 rounded-lg cursor-pointer transition-all ${paymentMethod === 'paypal' ? 'bg-blue-500/30 border-blue-500' : 'bg-slate-700/50 border-slate-600'} border`}>
                <span className="font-semibold">باي بال</span>
                <input type="radio" name="payment" value="paypal" checked={paymentMethod === 'paypal'} onChange={(e) => setPaymentMethod(e.target.value)} className="form-radio h-5 w-5 text-blue-500 bg-slate-800 border-slate-600 focus:ring-blue-500" />
            </label>
        </div>

        <div className="space-y-3 pt-2">
            <button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-4 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300">
                اشتر الآن
            </button>
            <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 rounded-lg flex items-center justify-center space-x-2 transition-colors">
                <span>PayPal</span>
            </button>
             <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 rounded-lg flex items-center justify-center space-x-2 transition-colors">
                <span>Pay Later</span>
            </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
