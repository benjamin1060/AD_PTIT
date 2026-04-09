import React, { useState } from 'react';
import { X, Upload, Plus, Trash2 } from 'lucide-react';
import { Product, RecipeItem } from '../../types';

interface ProductFormProps {
  isOpen: boolean;
  onClose: () => void;
  product?: Product;
}

const ProductForm: React.FC<ProductFormProps> = ({ isOpen, onClose, product }) => {
  const [activeTab, setActiveTab] = useState<'info' | 'recipe'>('info');
  const [formData, setFormData] = useState({
    name: product?.name || '',
    price: product?.price || 0,
    category: product?.category || 'Bắp',
    image: product?.image || '',
  });
  const [recipeItems, setRecipeItems] = useState<RecipeItem[]>(product?.recipe || []);

  if (!isOpen) return null;

  const handleSubmit = () => {
    // Handle form submission
    console.log('Form data:', formData);
    console.log('Recipe:', recipeItems);
    onClose();
  };

  const addRecipeItem = () => {
    const newItem: RecipeItem = {
      id: Date.now().toString(),
      materialId: '',
      materialName: '',
      stockUnit: 'kg',
      quantity: 0,
      usageUnit: 'gram',
    };
    setRecipeItems([...recipeItems, newItem]);
  };

  const removeRecipeItem = (id: string) => {
    setRecipeItems(recipeItems.filter(item => item.id !== id));
  };

  const updateRecipeItem = (id: string, field: keyof RecipeItem, value: any) => {
    setRecipeItems(recipeItems.map(item =>
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800">
            {product ? 'Chỉnh sửa Sản phẩm' : 'Thêm Sản phẩm Mới'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <div className="flex">
            <button
              className={`px-6 py-3 font-medium ${
                activeTab === 'info'
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setActiveTab('info')}
            >
              Thông tin chung
            </button>
            <button
              className={`px-6 py-3 font-medium ${
                activeTab === 'recipe'
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setActiveTab('recipe')}
            >
              Định mức Nguyên liệu
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 220px)' }}>
          {activeTab === 'info' ? (
            <div className="space-y-6">
              {/* Product Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tên sản phẩm <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Nhập tên sản phẩm"
                />
              </div>

              {/* Price */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Giá bán <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="number"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    placeholder="0"
                  />
                  <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500">
                    VNĐ
                  </span>
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Loại sản phẩm <span className="text-red-500">*</span>
                </label>
                <select
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                >
                  <option value="Bắp">Bắp</option>
                  <option value="Nước">Nước</option>
                  <option value="Snack">Snack</option>
                </select>
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ảnh minh họa
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-500 cursor-pointer">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Kéo thả hoặc click để tải ảnh lên</p>
                  <p className="text-xs text-gray-500 mt-1">PNG, JPG (max 2MB)</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Search & Add */}
              <div className="flex items-center space-x-4">
                <input
                  type="text"
                  placeholder="Tìm nguyên liệu kho..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                <button
                  onClick={addRecipeItem}
                  className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Thêm
                </button>
              </div>

              {/* Recipe Table */}
              {recipeItems.length > 0 ? (
                <div>
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                          Tên Nguyên liệu
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                          Đơn vị kho
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                          Số lượng tiêu hao
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                          Đơn vị dùng
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                          Hành động
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {recipeItems.map((item) => (
                        <tr key={item.id}>
                          <td className="px-4 py-3">
                            <input
                              type="text"
                              className="w-full px-2 py-1 border border-gray-300 rounded"
                              value={item.materialName}
                              onChange={(e) => updateRecipeItem(item.id, 'materialName', e.target.value)}
                              placeholder="Tên nguyên liệu"
                            />
                          </td>
                          <td className="px-4 py-3">
                            <select
                              className="w-full px-2 py-1 border border-gray-300 rounded"
                              value={item.stockUnit}
                              onChange={(e) => updateRecipeItem(item.id, 'stockUnit', e.target.value)}
                            >
                              <option value="kg">Kg</option>
                              <option value="cái">Cái</option>
                              <option value="lít">Lít</option>
                            </select>
                          </td>
                          <td className="px-4 py-3">
                            <input
                              type="number"
                              className="w-full px-2 py-1 border border-gray-300 rounded"
                              value={item.quantity}
                              onChange={(e) => updateRecipeItem(item.id, 'quantity', Number(e.target.value))}
                            />
                          </td>
                          <td className="px-4 py-3">
                            <select
                              className="w-full px-2 py-1 border border-gray-300 rounded"
                              value={item.usageUnit}
                              onChange={(e) => updateRecipeItem(item.id, 'usageUnit', e.target.value)}
                            >
                              <option value="gram">Gram</option>
                              <option value="cái">Cái</option>
                              <option value="ml">ML</option>
                            </select>
                          </td>
                          <td className="px-4 py-3">
                            <button
                              onClick={() => removeRecipeItem(item.id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  Chưa có định mức nguyên liệu. Nhấn "Thêm" để thêm mới.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-4 p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            Hủy bỏ
          </button>
          <button
            onClick={handleSubmit}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            {activeTab === 'info' ? 'Tiếp tục' : 'Lưu & Kích hoạt'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductForm;
