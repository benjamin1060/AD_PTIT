import React from 'react';
import { X } from 'lucide-react';
import { Material, StockTransaction } from '../../types';

interface StockCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  material: Material;
}

// Mock stock transactions
const mockTransactions: StockTransaction[] = [
  {
    id: '1',
    materialId: '1',
    type: 'Nhập',
    date: '2024-11-25 14:30',
    referenceCode: 'PN-001',
    quantity: 50,
    balance: 55,
    note: 'Nhập từ NCC A',
  },
  {
    id: '2',
    materialId: '1',
    type: 'Bán',
    date: '2024-11-26 10:15',
    referenceCode: 'POS-234',
    quantity: -5,
    balance: 50,
    note: 'Bán hàng',
  },
  {
    id: '3',
    materialId: '1',
    type: 'Bán',
    date: '2024-11-27 16:45',
    referenceCode: 'POS-245',
    quantity: -10,
    balance: 40,
    note: 'Bán hàng',
  },
  {
    id: '4',
    materialId: '1',
    type: 'Hủy',
    date: '2024-11-28 09:20',
    referenceCode: 'HD-012',
    quantity: -2,
    balance: 38,
    note: 'Hư hỏng',
  },
  {
    id: '5',
    materialId: '1',
    type: 'Bán',
    date: '2024-11-28 18:00',
    referenceCode: 'POS-256',
    quantity: -33,
    balance: 5,
    note: 'Bán hàng',
  },
];

const StockCardModal: React.FC<StockCardModalProps> = ({ isOpen, onClose, material }) => {
  if (!isOpen) return null;

  const getTransactionColor = (type: string) => {
    switch (type) {
      case 'Nhập':
        return 'text-green-600';
      case 'Bán':
        return 'text-gray-900';
      case 'Hủy':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getQuantityDisplay = (quantity: number) => {
    if (quantity > 0) {
      return <span className="text-green-600 font-semibold">+{quantity}</span>;
    } else {
      return <span className="text-red-600 font-semibold">{quantity}</span>;
    }
  };

  const getStatusBadge = (status: string) => {
    const badges = {
      low: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'SẮP HẾT' },
      out: { bg: 'bg-red-100', text: 'text-red-800', label: 'HẾT HÀNG' },
      normal: { bg: 'bg-green-100', text: 'text-green-800', label: 'ĐỦ HÀNG' },
    };
    const badge = badges[status as keyof typeof badges] || badges.normal;
    return (
      <span className={`px-3 py-1 text-xs font-semibold rounded-full ${badge.bg} ${badge.text}`}>
        {badge.label}
      </span>
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-primary-600 text-white">
          <h2 className="text-xl font-bold">Thẻ Kho: {material.name}</h2>
          <button 
            onClick={onClose} 
            className="text-white hover:text-primary-100"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Transaction History */}
        <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 200px)' }}>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Lịch sử Giao dịch</h3>

          <div>
            <table className="w-full">
              <thead className="bg-gray-50 border-b-2 border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ngày giờ
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Loại giao dịch
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Số chứng từ
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Biến động
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tồn cuối
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {mockTransactions.map((transaction) => (
                  <tr key={transaction.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">
                      {transaction.date}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className={`text-sm font-semibold ${getTransactionColor(transaction.type)}`}>
                        {transaction.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 font-mono">
                      {transaction.referenceCode}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-right">
                      {getQuantityDisplay(transaction.quantity)} {material.unit}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-semibold text-gray-900 text-right">
                      {transaction.balance} {material.unit}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {mockTransactions.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              Chưa có giao dịch nào
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};

export default StockCardModal;
