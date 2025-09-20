import React, { useState, useContext } from 'react';
import { ProductContext } from '../../contexts/ProductContext';
import { useNavigate } from 'react-router-dom';
import { Product } from '../../types';

const InputField: React.FC<{label: string, id: string, value: string | number, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, type?: string, required?: boolean}> = 
  ({ label, id, value, onChange, type = 'text', required = true }) => (
    <div>
        <label htmlFor={id} className="block mb-2 text-sm font-medium text-gray-300">{label}</label>
        <input
            type={type}
            id={id}
            value={value}
            onChange={onChange}
            required={required}
            className="w-full bg-slate-700/50 border border-slate-600 rounded-lg py-2.5 px-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
    </div>
);

const TextAreaField: React.FC<{label: string, id: string, value: string, onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void, rows?: number}> = 
  ({ label, id, value, onChange, rows = 3 }) => (
    <div>
        <label htmlFor={id} className="block mb-2 text-sm font-medium text-gray-300">{label}</label>
        <textarea
            id={id}
            value={value}
            onChange={onChange}
            rows={rows}
            className="w-full bg-slate-700/50 border border-slate-600 rounded-lg py-2.5 px-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="كل عنصر في سطر منفصل"
        />
    </div>
);

const AddBook: React.FC = () => {
  const context = useContext(ProductContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    shortDescription: '',
    price: '',
    originalPrice: '',
    imageUrl: '',
    tag: '',
    longDescription: '',
    chapters: '',
    features: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!context) return;
    
    const newBook: Omit<Product, 'id' | 'reviews'> = {
      title: formData.title,
      shortDescription: formData.shortDescription,
      price: parseFloat(formData.price),
      originalPrice: parseFloat(formData.originalPrice),
      imageUrl: formData.imageUrl,
      tag: formData.tag || undefined,
      longDescription: formData.longDescription,
      chapters: formData.chapters.split('\n').filter(line => line.trim() !== ''),
      features: formData.features.split('\n').filter(line => line.trim() !== ''),
    };
    
    context.addProduct(newBook);
    alert('تم نشر الكتاب بنجاح!');
    navigate('/admin');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">إضافة كتاب جديد</h1>
        <p className="text-gray-400">املأ الحقول التالية لنشر كتاب جديد على الموقع.</p>
      </div>
      
      <form onSubmit={handleSubmit} className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-slate-700/50 space-y-6">
        <InputField label="عنوان الكتاب" id="title" value={formData.title} onChange={handleChange} />
        <InputField label="وصف قصير (للبطاقة)" id="shortDescription" value={formData.shortDescription} onChange={handleChange} />
        <TextAreaField label="وصف طويل (لصفحة التفاصيل)" id="longDescription" value={formData.longDescription} onChange={(e) => handleChange(e)} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField label="السعر الحالي ($)" id="price" type="number" value={formData.price} onChange={handleChange} />
            <InputField label="السعر الأصلي (مشطوب) ($)" id="originalPrice" type="number" value={formData.originalPrice} onChange={handleChange} />
        </div>
        
        <InputField label="رابط صورة الغلاف" id="imageUrl" value={formData.imageUrl} onChange={handleChange} />
        <InputField label="وسم (اختياري، مثل 'إصدار جديد')" id="tag" value={formData.tag} onChange={handleChange} required={false} />
        
        <TextAreaField label="الفصول" id="chapters" value={formData.chapters} onChange={(e) => handleChange(e)} rows={5} />
        <TextAreaField label="الميزات" id="features" value={formData.features} onChange={(e) => handleChange(e)} rows={5} />

        <div>
            <button type="submit" className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold text-lg py-3 px-8 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300">
                نشر الكتاب
            </button>
        </div>
      </form>
    </div>
  );
};

export default AddBook;
