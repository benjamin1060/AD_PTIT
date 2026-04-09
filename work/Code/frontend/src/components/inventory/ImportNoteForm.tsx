import React, { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { ImportNote, Supplier, Material } from '../../types';
import AddSupplierModal from './AddSupplierModal';

interface ImportNoteFormProps {
  isOpen: boolean;
  onClose: () => void;
  note?: ImportNote;
}

// Mock data
const mockSuppliers: Supplier[] = [
  { id: '1', name: 'CocaCola Vietnam', address: '123 Nguyễn Huệ, Q.1, TP.HCM', phone: '028-3829-5555' },
  { id: '2', name: 'Pepsico Distributors', address: '456 Lê Lợi, Q.1, TP.HCM', phone: '028-3824-6666' },
  { id: '3', name: 'Local Corn Supplier', address: '789 Trần Hưng Đạo, Q.5, TP.HCM', phone: '028-3835-7777' },
  { id: '4', name: 'Cinestar Snacks Ltd', address: '321 Võ Văn Tần, Q.3, TP.HCM', phone: '028-3930-8888' },
  { id: '5', name: 'Fresh Food Vietnam', address: '555 Hai Bà Trưng, Q.1, TP.HCM', phone: '028-3822-9999' },
];

const mockMaterials: Material[] = [
  { id: '1', name: 'Ngô hạt Mỹ', unit: 'kg', currentStock: 5, minStock: 20, status: 'low' },
  { id: '2', name: 'Hộp giấy L', unit: 'cái', currentStock: 50, minStock: 100, status: 'low' },
  { id: '3', name: 'Caramel Syrup', unit: 'lít', currentStock: 0, minStock: 10, status: 'out' },
  { id: '4', name: 'Paper Cup (Size L)', unit: 'hộp', currentStock: 30, minStock: 50, status: 'low' },
  { id: '5', name: 'Pepsi 22oz', unit: 'chai', currentStock: 0, minStock: 50, status: 'out' },
  { id: '6', name: 'Coca Cola 22oz', unit: 'chai', currentStock: 8, minStock: 50, status: 'low' },
  { id: '7', name: 'Phô mai bột', unit: 'kg', currentStock: 2, minStock: 10, status: 'low' },
  { id: '8', name: 'Bơ thực vật', unit: 'kg', currentStock: 3, minStock: 15, status: 'low' },
  { id: '9', name: 'Muối', unit: 'kg', currentStock: 5, minStock: 20, status: 'low' },
  { id: '10', name: 'Snack khoai tây', unit: 'gói', currentStock: 10, minStock: 50, status: 'low' },
];

interface ImportLineItem {
  id: string;
  materialId: string;
  materialName: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  expiryDate: string;
  lotNumber: string;
}

const ImportNoteForm: React.FC<ImportNoteFormProps> = ({ isOpen, onClose }) => {
  const [importDate, setImportDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);
  const [lineItems, setLineItems] = useState<ImportLineItem[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>(mockSuppliers);
  const [isAddSupplierOpen, setIsAddSupplierOpen] = useState(false);
  const [showPrintDialog, setShowPrintDialog] = useState(false);
  
  // Current input row
  const [currentItem, setCurrentItem] = useState({
    materialId: '',
    quantity: 0,
    unitPrice: 0,
    expiryDate: '',
    lotNumber: '',
  });

  if (!isOpen) return null;

  const generateImportCode = () => {
    return `PN${Date.now().toString().slice(-6)}`;
  };

  const handleAddSupplier = (newSupplier: { name: string; phone: string; address: string }) => {
    const supplier: Supplier = {
      id: Date.now().toString(),
      ...newSupplier,
    };
    setSuppliers([...suppliers, supplier]);
    setSelectedSupplier(supplier);
  };

  const handleSelectSupplier = (supplierId: string) => {
    const supplier = suppliers.find(s => s.id === supplierId);
    setSelectedSupplier(supplier || null);
  };

  const handleAddLineItem = () => {
    if (!currentItem.materialId || currentItem.quantity <= 0 || currentItem.unitPrice <= 0) {
      alert('Vui lòng điền đầy đủ thông tin nguyên liệu, số lượng và đơn giá!');
      return;
    }

    const material = mockMaterials.find(m => m.id === currentItem.materialId);
    if (!material) return;

    const newItem: ImportLineItem = {
      id: Date.now().toString(),
      materialId: currentItem.materialId,
      materialName: material.name,
      unit: material.unit,
      quantity: currentItem.quantity,
      unitPrice: currentItem.unitPrice,
      expiryDate: currentItem.expiryDate,
      lotNumber: currentItem.lotNumber,
    };

    setLineItems([...lineItems, newItem]);
    
    // Reset input
    setCurrentItem({
      materialId: '',
      quantity: 0,
      unitPrice: 0,
      expiryDate: '',
      lotNumber: '',
    });
  };

  const removeLineItem = (id: string) => {
    setLineItems(lineItems.filter(item => item.id !== id));
  };

  const calculateTotal = () => {
    return lineItems.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
  };

  const handleSubmit = () => {
    if (!selectedSupplier) {
      alert('Vui lòng chọn nhà cung cấp!');
      return;
    }
    if (lineItems.length === 0) {
      alert('Vui lòng thêm ít nhất một nguyên liệu!');
      return;
    }

    console.log('Import Note:', {
      date: importDate,
      supplier: selectedSupplier,
      items: lineItems,
      total: calculateTotal(),
    });
    setShowPrintDialog(true);
  };

  const handlePrint = () => {
    console.log('Printing import note...');
    alert('Tính năng in phiếu đang phát triển. Phiếu đã được lưu thành công!');
    setShowPrintDialog(false);
    onClose();
  };

  const handleCloseWithoutPrint = () => {
    setShowPrintDialog(false);
    onClose();
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-6xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Tạo Phiếu Nhập Kho</h2>
            <p className="text-sm text-gray-500 mt-1">Mã: <span className="font-mono font-semibold">{generateImportCode()}</span></p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 200px)' }}>
          {/* General Info Section */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            {/* Import Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ngày nhập <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                value={importDate}
                onChange={(e) => setImportDate(e.target.value)}
              />
            </div>

            {/* Supplier */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nhà Cung Cấp <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center space-x-2">
                <select
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={selectedSupplier?.id || ''}
                  onChange={(e) => handleSelectSupplier(e.target.value)}
                >
                  <option value="">-- Chọn nhà cung cấp --</option>
                  {suppliers.map(supplier => (
                    <option key={supplier.id} value={supplier.id}>{supplier.name}</option>
                  ))}
                </select>
                <button 
                  onClick={() => setIsAddSupplierOpen(true)}
                  className="p-2 border border-primary-600 rounded-lg hover:bg-primary-50 text-primary-600"
                  title="Thêm nhà cung cấp mới"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Supplier Info Panel */}
          {selectedSupplier && (
            <div className="bg-gray-50 p-4 rounded-lg mb-6 border border-gray-200">
              <h4 className="font-semibold text-gray-800 mb-2">Thông tin nhà cung cấp</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Địa chỉ:</span>
                  <span className="ml-2 text-gray-800">{selectedSupplier.address}</span>
                </div>
                <div>
                  <span className="text-gray-600">SĐT:</span>
                  <span className="ml-2 text-gray-800">{selectedSupplier.phone}</span>
                </div>
              </div>
            </div>
          )}

          {/* Input Section */}
          <div className="bg-blue-50 p-4 rounded-lg mb-6 border-2 border-primary-300">
            <h4 className="font-semibold text-gray-800 mb-4">Thêm Nguyên liệu</h4>
            <div className="grid grid-cols-6 gap-3">
              {/* Material Selection */}
              <div className="col-span-2">
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Tìm Nguyên liệu
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={currentItem.materialId}
                  onChange={(e) => setCurrentItem({ ...currentItem, materialId: e.target.value })}
                >
                  <option value="">-- Chọn nguyên liệu --</option>
                  {mockMaterials.map(material => (
                    <option key={material.id} value={material.id}>
                      {material.name} ({material.unit})
                    </option>
                  ))}
                </select>
              </div>

              {/* Quantity */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Số lượng</label>
                <input
                  type="number"
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={currentItem.quantity || ''}
                  onChange={(e) => setCurrentItem({ ...currentItem, quantity: Number(e.target.value) })}
                  placeholder="0"
                />
              </div>

              {/* Unit Price */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Đơn giá</label>
                <input
                  type="number"
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={currentItem.unitPrice || ''}
                  onChange={(e) => setCurrentItem({ ...currentItem, unitPrice: Number(e.target.value) })}
                  placeholder="0"
                />
              </div>

              {/* Expiry Date */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Hạn SD</label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={currentItem.expiryDate}
                  onChange={(e) => setCurrentItem({ ...currentItem, expiryDate: e.target.value })}
                />
              </div>

              {/* Lot Number */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Số lô</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={currentItem.lotNumber}
                  onChange={(e) => setCurrentItem({ ...currentItem, lotNumber: e.target.value })}
                  placeholder="LOT-001"
                />
              </div>
            </div>

            <button
              onClick={handleAddLineItem}
              className="mt-3 flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Thêm dòng
            </button>
          </div>

          {/* Line Items Table */}
          {lineItems.length > 0 ? (
            <div>
              <table className="w-full border border-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase border-b">
                      Tên hàng
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase border-b">
                      ĐVT
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase border-b">
                      SL
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase border-b">
                      Đơn giá
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase border-b">
                      Thành tiền
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase border-b">
                      HSD
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase border-b">
                      Hành động
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {lineItems.map((item) => (
                    <tr key={item.id}>
                      <td className="px-4 py-3 text-sm text-gray-900">{item.materialName}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{item.unit}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 text-right">{item.quantity}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 text-right">
                        {formatPrice(item.unitPrice)}
                      </td>
                      <td className="px-4 py-3 text-sm font-semibold text-gray-900 text-right">
                        {formatPrice(item.quantity * item.unitPrice)}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">
                        {item.expiryDate || '--'}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <button
                          onClick={() => removeLineItem(item.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-gray-50 font-semibold">
                    <td colSpan={4} className="px-4 py-3 text-right text-gray-800">
                      Tổng cộng:
                    </td>
                    <td className="px-4 py-3 text-right text-lg text-primary-600">
                      {formatPrice(calculateTotal())}
                    </td>
                    <td colSpan={2}></td>
                  </tr>
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500 border border-dashed border-gray-300 rounded-lg">
              Chưa có nguyên liệu nào được thêm.<br />
              Sử dụng form bên trên để thêm nguyên liệu vào phiếu nhập.
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-4 p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-white"
          >
            Hủy bỏ
          </button>
          <button
            onClick={handleSubmit}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            Lưu & Nhập Kho
          </button>
        </div>
      </div>

      {/* Add Supplier Modal */}
      <AddSupplierModal
        isOpen={isAddSupplierOpen}
        onClose={() => setIsAddSupplierOpen(false)}
        onAdd={handleAddSupplier}
      />

      {/* Print Dialog */}
      {showPrintDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60]">
          <div className="bg-white rounded-lg p-6 max-w-sm shadow-2xl">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Nhập kho thành công!</h3>
            <p className="text-gray-600 mb-6">Bạn có muốn in phiếu nhập không?</p>
            <div className="flex items-center justify-end space-x-3">
              <button
                onClick={handleCloseWithoutPrint}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Không
              </button>
              <button
                onClick={handlePrint}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
              >
                In phiếu
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImportNoteForm;
