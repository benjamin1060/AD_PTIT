import React, { useState } from 'react';
import { AlertTriangle, Plus, FileText } from 'lucide-react';
import { Material, ImportNote } from '../../types';
import ImportNoteForm from './ImportNoteForm';
import ImportNoteDetailModal from './ImportNoteDetailModal';

// Mock data
const mockMaterials: Material[] = [
  { id: '1', name: 'Bắp Mỹ', unit: 'kg', currentStock: 5, minStock: 20, status: 'low' },
  { id: '2', name: 'Phô mai bột', unit: 'kg', currentStock: 2, minStock: 10, status: 'low' },
  { id: '3', name: 'Pepsi 22oz', unit: 'chai', currentStock: 0, minStock: 50, status: 'out' },
  { id: '4', name: 'Hộp giấy L', unit: 'cái', currentStock: 15, minStock: 100, status: 'low' },
  { id: '5', name: 'Coca Cola 22oz', unit: 'chai', currentStock: 8, minStock: 50, status: 'low' },
  { id: '6', name: 'Caramel Syrup', unit: 'lít', currentStock: 0, minStock: 10, status: 'out' },
  { id: '7', name: 'Hộp giấy M', unit: 'cái', currentStock: 25, minStock: 100, status: 'low' },
  { id: '8', name: 'Ly nhựa size L', unit: 'cái', currentStock: 12, minStock: 200, status: 'low' },
];

const mockImportNotes: ImportNote[] = [
  {
    id: '1',
    code: 'PN001',
    date: '2024-11-28',
    supplierId: '1',
    supplierName: 'CocaCola Vietnam',
    status: 'completed',
    totalAmount: 5000000,
    items: [
      { id: '1', materialId: '1', materialName: 'Pepsi 22oz', unit: 'chai', quantity: 100, unitPrice: 15000, totalPrice: 1500000, expiryDate: '2025-06-30', lotNumber: 'LOT001' },
      { id: '2', materialId: '2', materialName: 'Coca Cola 22oz', unit: 'chai', quantity: 100, unitPrice: 15000, totalPrice: 1500000, expiryDate: '2025-06-30', lotNumber: 'LOT002' },
      { id: '3', materialId: '3', materialName: '7Up 22oz', unit: 'chai', quantity: 100, unitPrice: 14000, totalPrice: 1400000, expiryDate: '2025-06-30', lotNumber: 'LOT003' },
      { id: '4', materialId: '4', materialName: 'Sprite 22oz', unit: 'chai', quantity: 50, unitPrice: 14000, totalPrice: 700000, expiryDate: '2025-06-30', lotNumber: 'LOT004' }
    ]
  },
  {
    id: '2',
    code: 'PN002',
    date: '2024-11-29',
    supplierId: '2',
    supplierName: 'Pepsico Distributors',
    status: 'completed',
    totalAmount: 3500000,
    items: []
  },
  {
    id: '3',
    code: 'PN003',
    date: '2024-11-27',
    supplierId: '3',
    supplierName: 'Local Corn Supplier',
    status: 'completed',
    totalAmount: 2800000,
    items: []
  },
  {
    id: '4',
    code: 'PN004',
    date: '2024-11-29',
    supplierId: '1',
    supplierName: 'CocaCola Vietnam',
    status: 'draft',
    totalAmount: 1500000,
    items: []
  },
  {
    id: '5',
    code: 'PN005',
    date: '2024-11-26',
    supplierId: '2',
    supplierName: 'Pepsico Distributors',
    status: 'completed',
    totalAmount: 4200000,
    items: []
  },
];

const InventoryDashboard: React.FC = () => {
  const [materials] = useState<Material[]>(mockMaterials);
  const [importNotes] = useState<ImportNote[]>(mockImportNotes);
  const [isImportFormOpen, setIsImportFormOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState<ImportNote | null>(null);

  const handleViewDetail = (note: ImportNote) => {
    setSelectedNote(note);
    setIsDetailModalOpen(true);
  };

  const handleCloseDetail = () => {
    setIsDetailModalOpen(false);
    setSelectedNote(null);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const lowStockItems = materials.filter(m => m.status !== 'normal');

  return (
    <div className="space-y-6">
      {/* Khu vực 1: Dashboard - Cảnh báo Tồn kho */}
      <div className="bg-white rounded-lg shadow">

        <div className="p-6">
          {lowStockItems.length > 0 ? (
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b-2 border-gray-200">
                    Tên Nguyên liệu
                  </th>
                  <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700 border-b-2 border-gray-200">
                    Đơn vị
                  </th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700 border-b-2 border-gray-200">
                    Tồn hiện tại
                  </th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700 border-b-2 border-gray-200">
                    Định mức
                  </th>
                </tr>
              </thead>
              <tbody>
                {lowStockItems.map((material) => (
                  <tr
                    key={material.id}
                    className={`${
                      material.status === 'out' ? 'bg-red-50' : 'bg-orange-50'
                    }`}
                  >
                    <td className="px-4 py-3 border-b border-gray-200">
                      <span
                        className={`font-semibold ${
                          material.status === 'out' ? 'text-red-700' : 'text-orange-700'
                        }`}
                      >
                        {material.name}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center text-gray-700 border-b border-gray-200">
                      {material.unit}
                    </td>
                    <td className={`px-4 py-3 text-right font-bold border-b border-gray-200 ${
                      material.status === 'out' ? 'text-red-600' : 'text-orange-600'
                    }`}>
                      {material.currentStock}
                    </td>
                    <td className="px-4 py-3 text-right text-gray-700 border-b border-gray-200">
                      {material.minStock}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <AlertTriangle className="w-12 h-12 mx-auto mb-2 text-gray-400" />
              <p>Không có cảnh báo tồn kho</p>
            </div>
          )}
        </div>
      </div>

      {/* Khu vực 2: Lịch sử Nhập hàng - Danh sách Phiếu nhập */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <FileText className="w-6 h-6 text-primary-600" />
              <h2 className="text-xl font-bold text-gray-800">Lịch sử Nhập hàng - Danh sách Phiếu nhập</h2>
            </div>
            <button 
              onClick={() => setIsImportFormOpen(true)}
              className="flex items-center px-5 py-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium shadow-md"
            >
              <Plus className="w-5 h-5 mr-2" />
              Tạo phiếu nhập
            </button>
          </div>
        </div>

        <div className="p-6">
          <table className="w-full">
            <thead className="bg-gray-50 border-b-2 border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                  Mã Phiếu
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                  Ngày nhập
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                  Nhà Cung Cấp
                </th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">
                  Tổng tiền
                </th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-gray-700">
                  Hành động
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {importNotes.map((note) => (
                <tr key={note.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <FileText className="w-5 h-5 text-gray-400 mr-2" />
                      <span className="text-sm font-semibold text-gray-900">{note.code}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-700">
                      {new Date(note.date).toLocaleDateString('vi-VN')}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{note.supplierName}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="text-sm font-bold text-gray-900">
                      {formatPrice(note.totalAmount)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <button 
                      onClick={() => handleViewDetail(note)}
                      className="text-primary-600 hover:text-primary-900 font-medium text-sm"
                    >
                      Xem chi tiết
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Import Note Form Modal */}
      <ImportNoteForm
        isOpen={isImportFormOpen}
        onClose={() => setIsImportFormOpen(false)}
      />

      {/* Import Note Detail Modal */}
      {selectedNote && (
        <ImportNoteDetailModal
          isOpen={isDetailModalOpen}
          onClose={handleCloseDetail}
          note={selectedNote}
        />
      )}
    </div>
  );
};

export default InventoryDashboard;
