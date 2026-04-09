import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ProductsPage from './pages/ProductsPage';
import CombosPage from './pages/CombosPage';
import InventoryPage from './pages/InventoryPage';
import './index.css';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/fb/products" replace />} />
          <Route path="/fb/products" element={<ProductsPage />} />
          <Route path="/fb/combos" element={<CombosPage />} />
          <Route path="/fb/inventory" element={<InventoryPage />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
