import React, { useState } from 'react';
import { X, Upload, Plus, Trash2, Search } from 'lucide-react';
import { Combo, ComboComponent, Product } from '../../types';

interface ComboFormProps {
  isOpen: boolean;
  onClose: () => void;
  combo?: Combo;
}

// Mock available products
const mockAvailableProducts: Product[] = [
  { id: '1', name: 'Pepsi Lớn', category: 'Nước', price: 35000, image: '' },
  { id: '2', name: '7Up Lớn', category: 'Nước', price: 35000, image: '' },
  { id: '3', name: 'Bắp Ngọt Lớn', category: 'Bắp', price: 45000, image: '' },
  { id: '4', name: 'Bắp Phô mai Lớn', category: 'Bắp', price: 55000, image: '' },
  { id: '5', name: 'Snack Khoai tây', category: 'Snack', price: 25000, image: '' },
];

const ComboForm: React.FC<ComboFormProps> = ({ isOpen, onClose, combo }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: combo?.name || '',
    price: combo?.price || 0,
    description: combo?.description || '',
    image: combo?.image || '',
  });
  const [components, setComponents] = useState<ComboComponent[]>(combo?.components || []);
  const [searchTerm, setSearchTerm] = useState('');
  const [showQuantityModal, setShowQuantityModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantityInput, setQuantityInput] = useState(1);

  if (!isOpen) return null;

  const handleSubmit = () => {
    console.log('Combo data:', formData);
    console.log('Components:', components);
    onClose();
  };

  const openQuantityModal = (product: Product) => {
    setSelectedProduct(product);
    setQuantityInput(1);
    setShowQuantityModal(true);
  };

  const addComponent = () => {
    if (!selectedProduct) return;
    const newComponent: ComboComponent = {
      id: Date.now().toString(),
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      quantity: quantityInput,
      allowSubstitution: false,
    };
    setComponents([...components, newComponent]);
    setShowQuantityModal(false);
    setSelectedProduct(null);
  };

  const removeComponent = (id: string) => {
    setComponents(components.filter(c => c.id !== id));
  };

  const updateComponent = (id: string, field: keyof ComboComponent, value: any) => {
    setComponents(components.map(c =>
      c.id === id ? { ...c, [field]: value } : c
    ));
  };

  const filteredProducts = mockAvailableProducts.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-6xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {combo ? 'Chỉnh sửa Combo' : 'Thêm Combo Mới'}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Bước {currentStep}/2: {currentStep === 1 ? 'Thông tin chung' : 'Cấu hình thành phần'}
            </p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Steps */}
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
          <div className="flex items-center justify-center space-x-4">
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                currentStep >= 1 ? 'bg-primary-600 text-white' : 'bg-gray-300 text-gray-600'
              }`}>
                1
              </div>
              <span className="ml-2 text-sm font-medium text-gray-700">Thông tin chung</span>
            </div>
            <div className="w-24 h-1 bg-gray-300">
              <div className={`h-full ${currentStep >= 2 ? 'bg-primary-600' : 'bg-gray-300'}`} />
            </div>
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                currentStep >= 2 ? 'bg-primary-600 text-white' : 'bg-gray-300 text-gray-600'
              }`}>
                2
              </div>
              <span className="ml-2 text-sm font-medium text-gray-700">Cấu hình thành phần</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 280px)' }}>
          {currentStep === 1 ? (
            <div className="space-y-6 max-w-2xl mx-auto">
              {/* Combo Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tên Combo <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="VD: Combo Couple"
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

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mô tả
                </label>
                <textarea
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="VD: 2 Pepsi Lớn + 1 Bắp Phô mai Lớn"
                />
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ảnh Combo
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-500 cursor-pointer">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Kéo thả hoặc click để tải ảnh lên</p>
                  <p className="text-xs text-gray-500 mt-1">PNG, JPG (max 2MB)</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-6">
              {/* Left Panel - Available Products */}
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Danh sách Sản phẩm</h3>
                
                {/* Search */}
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Tìm sản phẩm..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>

                {/* Product List */}
                <div className="space-y-2" style={{ maxHeight: '400px', overflowY: 'auto' }}>
                  {filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
                    >
                      <div>
                        <p className="font-medium text-gray-800">{product.name}</p>
                        <p className="text-sm text-gray-500">{product.category}</p>
                      </div>
                      <button
                        onClick={() => openQuantityModal(product)}
                        className="p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Panel - Selected Components */}
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Thành phần Combo ({components.length})
                </h3>

                {components.length > 0 ? (
                  <div className="space-y-4">
                    {components.map((component) => (
                      <div key={component.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <p className="font-medium text-gray-800">{component.productName}</p>
                            <div className="flex items-center space-x-2 mt-2">
                              <label className="text-sm text-gray-600">Số lượng:</label>
                              <input
                                type="number"
                                min="1"
                                className="w-16 px-2 py-1 border border-gray-300 rounded"
                                value={component.quantity}
                                onChange={(e) => updateComponent(component.id, 'quantity', Number(e.target.value))}
                              />
                            </div>
                          </div>
                          <button
                            onClick={() => removeComponent(component.id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    Chưa có sản phẩm nào được thêm.<br />
                    Chọn sản phẩm từ danh sách bên trái.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            Hủy bỏ
          </button>

          <div className="flex items-center space-x-4">
            {currentStep === 2 && (
              <button
                onClick={() => setCurrentStep(1)}
                className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Quay lại
              </button>
            )}
            <button
              onClick={() => {
                if (currentStep === 1) {
                  setCurrentStep(2);
                } else {
                  handleSubmit();
                }
              }}
              className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
            >
              {currentStep === 1 ? 'Tiếp tục' : 'Lưu Combo'}
            </button>
          </div>
        </div>
      </div>

      {/* Quantity Input Modal */}
      {showQuantityModal && selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60]">
          <div className="bg-white rounded-lg p-6 w-96">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Nhập số lượng</h3>
            <p className="text-sm text-gray-600 mb-4">
              Sản phẩm: <span className="font-semibold">{selectedProduct.name}</span>
            </p>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Số lượng <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="1"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                value={quantityInput}
                onChange={(e) => setQuantityInput(Number(e.target.value))}
                autoFocus
              />
            </div>
            <div className="flex items-center justify-end space-x-3">
              <button
                onClick={() => setShowQuantityModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Hủy
              </button>
              <button
                onClick={addComponent}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
              >
                Thêm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ComboForm;
