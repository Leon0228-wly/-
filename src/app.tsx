import type { FunctionComponent } from 'preact';
import { Router, Route } from 'preact-router';
import Navbar from './components/common/Navbar';
import CartSidebar from './components/business/CartSidebar';
import ProductListPage from './pages/ProductListPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CheckoutPage from './pages/CheckoutPage';
import HomePage from './pages/HomePage';

import './index.css';

const App: FunctionComponent = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <Router>
          <Route path="/" component={HomePage} />
          <Route path="/products" component={ProductListPage} />
          <Route path="/product/:id" component={ProductDetailPage} />
          <Route path="/checkout" component={CheckoutPage} />
        </Router>
      </main>
      <CartSidebar />
    </div>
  );
};

export default App;
