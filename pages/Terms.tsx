
import React from 'react';
import { Link } from 'react-router-dom';

const Terms: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto py-12">
        <div className="flex justify-end mb-8">
            <Link to="/" className="text-gray-300 hover:text-white transition-colors duration-200">الرئيسية</Link>
        </div>
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 sm:p-12 shadow-lg border border-slate-700/50">
        <h1 className="text-4xl sm:text-5xl font-bold mb-8 text-center">الشروط والأحكام</h1>
        <div className="prose prose-invert prose-lg max-w-none text-gray-300 space-y-4">
          <p>
            باستخدامك هذا الموقع أو شرائك أي منتج رقمي, فإنك توافق على الشروط التالية:
          </p>
          <ul className="list-disc pr-5 space-y-2">
            <li>المنتجات الرقمية نهائية ولا تقبل الاسترجاع بعد التحميل.</li>
            <li>يُحظر إعادة بيع أو مشاركة المحتوى دون إذن خطي.</li>
            <li>قد نقوم بتحديث المحتوى أو الأسعار دون إشعار مسبق.</li>
          </ul>
          <p>
            لمزيد من المعلومات أو الدعم, تواصل معنا عبر قناة الدعم.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Terms;
