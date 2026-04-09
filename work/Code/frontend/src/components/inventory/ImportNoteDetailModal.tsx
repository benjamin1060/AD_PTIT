import React from 'react';
import { X, Printer } from 'lucide-react';
import { ImportNote } from '../../types';

interface ImportNoteDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  note: ImportNote;
}

const ImportNoteDetailModal: React.FC<ImportNoteDetailModalProps> = ({ isOpen, onClose, note }) => {
  if (!isOpen) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('vi-VN');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-primary-600 text-white">
          <div>
            <h2 className="text-xl font-bold">Chi tiết Phiếu Nhập</h2>
            <p className="text-sm text-primary-100 mt-1">Mã: {note.code}</p>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="p-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors"
              title="In phiếu"
            >
              <Printer className="w-5 h-5" />
            </button>
            <button 
              onClick={onClose} 
              className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 180px)' }}>
          {/* General Info */}
          <div className="grid grid-cols-2 gap-6 mb-6 pb-6 border-b border-gray-200">
            <div>
              <p className="text-sm text-gray-500 mb-1">Ngày nhập</p>
              <p className="text-base font-semibold text-gray-800">{formatDate(note.date)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Nhà cung cấp</p>
              <p className="text-base font-semibold text-gray-800">{note.supplierName}</p>
            </div>
          </div>

          {/* Items Table */}
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Chi tiết hàng hóa</h3>
            <table className="w-full border border-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase border-b">
                    STT
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase border-b">
                    Tên nguyên liệu
                  </th>
                  <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase border-b">
                    ĐVT
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase border-b">
                    Số lượng
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase border-b">
                    Đơn giá
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase border-b">
                    Thành tiền
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {note.items.map((item, index) => (
                  <tr key={item.id}>
                    <td className="px-4 py-3 text-sm text-gray-600">{index + 1}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{item.materialName}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 text-center">{item.unit}</td>
                    <td className="px-4 py-3 text-sm text-gray-900 text-right">{item.quantity}</td>
                    <td className="px-4 py-3 text-sm text-gray-900 text-right">
                      {formatPrice(item.unitPrice)}
                    </td>
                    <td className="px-4 py-3 text-sm font-semibold text-gray-900 text-right">
                      {formatPrice(item.totalPrice)}
                    </td>
                  </tr>
                ))}
                <tr className="bg-gray-50 font-semibold">
                  <td colSpan={5} className="px-4 py-3 text-right text-gray-800">
                    Tổng cộng:
                  </td>
                  <td className="px-4 py-3 text-right text-lg text-primary-600">
                    {formatPrice(note.totalAmount)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImportNoteDetailModal;
