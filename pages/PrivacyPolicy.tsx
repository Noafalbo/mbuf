
import React from 'react';
import { Link } from 'react-router-dom';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto py-12">
        <div className="flex justify-end mb-8">
            <Link to="/" className="text-gray-300 hover:text-white transition-colors duration-200">الرئيسية</Link>
        </div>
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 sm:p-12 shadow-lg border border-slate-700/50">
        <h1 className="text-4xl sm:text-5xl font-bold mb-8 text-center">سياسة الخصوصية</h1>
        <div className="prose prose-invert prose-lg max-w-none text-gray-300 space-y-4">
          <p>
            نحترم خصوصيتك. تُستخدم بياناتك لإتمام عملية الشراء، وإرسال تحديثات المنتج فقط.
          </p>
          <ul className="list-disc pr-5 space-y-2">
            <li>لا نبيع بياناتك لأي طرف ثالث.</li>
            <li>نستخدم مزودي خدمة موثوقين (مثل PayPal, SMTP) لمعالجة المدفوعات والإيميلات.</li>
            <li>يمكنك مراسلتنا لطلب حذف بريدك من سجلاتنا.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
