import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Library from './pages/Library';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import { ProductProvider } from './contexts/ProductContext';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AddBook from './pages/admin/AddBook';


function App() {
  const isAdminRoute = window.location.hash.startsWith('#/admin');

  return (
    <ProductProvider>
      <HashRouter>
        <div className="bg-slate-900 min-h-screen text-white font-['Tajawal'] flex flex-col">
          {!isAdminRoute && <Header />}
          <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Routes>
              {/* User Routes */}
              <Route path="/" element={<Library />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/checkout/:id" element={<Checkout />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<Terms />} />

              {/* Admin Routes */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="add-book" element={<AddBook />} />
              </Route>
            </Routes>
          </main>
          {!isAdminRoute && <Footer />}
        </div>
      </HashRouter>
    </ProductProvider>
  );
}

export default App;
