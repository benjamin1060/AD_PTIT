import React, { useState } from 'react';
import { Search, Plus, Edit, Trash2 } from 'lucide-react';
import { Product } from '../../types';
import ProductForm from './ProductForm';

// Mock data
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Bắp Phô mai Lớn',
    category: 'Bắp',
    price: 55000,
    image: '/images/popcorn.jpg'
  },
  {
    id: '2',
    name: 'Bắp Phô mai Vừa',
    category: 'Bắp',
    price: 45000,
    image: '/images/popcorn.jpg'
  },
  {
    id: '3',
    name: 'Bắp Caramel Lớn',
    category: 'Bắp',
    price: 50000,
    image: '/images/popcorn.jpg'
  },
  {
    id: '4',
    name: 'Pepsi Lớn',
    category: 'Nước',
    price: 35000,
    image: '/images/coke.jpg'
  },
  {
    id: '5',
    name: 'Pepsi Vừa',
    category: 'Nước',
    price: 25000,
    image: '/images/coke.jpg'
  },
  {
    id: '6',
    name: 'Coca Cola Lớn',
    category: 'Nước',
    price: 35000,
    image: '/images/coke.jpg'
  },
  {
    id: '7',
    name: '7Up Lớn',
    category: 'Nước',
    price: 35000,
    image: '/images/coke.jpg'
  },
  {
    id: '8',
    name: 'Snack Khoai tây',
    category: 'Snack',
    price: 25000,
    image: '/images/popcorn.jpg'
  },
  {
    id: '9',
    name: 'Snack Bí Đỏ',
    category: 'Snack',
    price: 25000,
    image: '/images/popcorn.jpg'
  },
  {
    id: '10',
    name: 'Nachos Cheese',
    category: 'Snack',
    price: 30000,
    image: '/images/popcorn.jpg'
  },
];

const ProductList: React.FC = () => {
  const [products] = useState<Product[]>(mockProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | undefined>(undefined);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const handleAddProduct = () => {
    setSelectedProduct(undefined);
    setIsFormOpen(true);
  };

  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setSelectedProduct(undefined);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  return (
    <div className="bg-white rounded-lg shadow">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-2xl font-bold text-gray-800">Danh sách Sản phẩm F&B</h2>
      </div>

      {/* Toolbar */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between space-x-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Tìm theo tên..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Add Button */}
          <button 
            onClick={handleAddProduct}
            className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            <Plus className="w-5 h-5 mr-2" />
            Thêm Sản phẩm
          </button>
        </div>
      </div>

      {/* Table */}
      <div>
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Hình ảnh
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Tên sản phẩm
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Loại
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Giá bán
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Hành động
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredProducts.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{product.name}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">{product.category}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-semibold text-gray-900">
                    {formatPrice(product.price)}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex items-center space-x-3">
                    <button 
                      onClick={() => handleEditProduct(product)}
                      className="text-primary-600 hover:text-primary-900"
                    >
                      <Edit className="w-5 h-5" />
                    </button>
                    <button className="text-red-600 hover:text-red-900">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredProducts.length === 0 && (
        <div className="p-12 text-center text-gray-500">
          Không tìm thấy sản phẩm nào
        </div>
      )}

      {/* Product Form Modal */}
      <ProductForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        product={selectedProduct}
      />
    </div>
  );
};

export default ProductList;
