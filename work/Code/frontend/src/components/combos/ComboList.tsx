import React, { useState } from 'react';
import { Search, Plus, Edit, Trash2 } from 'lucide-react';
import { Combo } from '../../types';
import ComboForm from './ComboForm';

// Mock data
const mockCombos: Combo[] = [
  {
    id: '1',
    name: 'Combo Couple',
    price: 99000,
    description: '2 Pepsi Lớn + 1 Bắp Phô mai Lớn',
    image: '/images/combo.jpg',
    components: []
  },
  {
    id: '2',
    name: 'Combo Family',
    price: 199000,
    description: '4 Nước ngọt + 2 Bắp Lớn + 2 Snack',
    image: '/images/combo.jpg',
    components: []
  },
  {
    id: '3',
    name: 'Combo Solo',
    price: 65000,
    description: '1 Nước ngọt Vừa + 1 Bắp Caramel Vừa',
    image: '/images/combo.jpg',
    components: []
  },
  {
    id: '4',
    name: 'Combo Best Friends',
    price: 120000,
    description: '2 Nước lớn + 2 Bắp Vừa + 2 Snack',
    image: '/images/combo.jpg',
    components: []
  },
  {
    id: '5',
    name: 'Combo VIP',
    price: 250000,
    description: '6 Nước lớn + 3 Bắp Lớn + 4 Snack',
    image: '/images/combo.jpg',
    components: []
  },
  {
    id: '6',
    name: 'Combo Sweet',
    price: 75000,
    description: '1 Nước lớn + 1 Bắp Caramel Lớn',
    image: '/images/combo.jpg',
    components: []
  },
];

const ComboList: React.FC = () => {
  const [combos] = useState<Combo[]>(mockCombos);
  const [searchTerm, setSearchTerm] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedCombo, setSelectedCombo] = useState<Combo | undefined>(undefined);

  const filteredCombos = combos.filter(combo =>
    combo.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddCombo = () => {
    setSelectedCombo(undefined);
    setIsFormOpen(true);
  };

  const handleEditCombo = (combo: Combo) => {
    setSelectedCombo(combo);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setSelectedCombo(undefined);
  };

  const handleDeleteCombo = (combo: Combo) => {
    if (window.confirm(`Bạn có chắc chắn muốn xóa combo "${combo.name}"?`)) {
      console.log('Deleting combo:', combo.id);
      // TODO: Implement delete logic
    }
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
        <h2 className="text-2xl font-bold text-gray-800">Danh sách Combo</h2>
      </div>

      {/* Toolbar */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between space-x-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Tìm kiếm Combo..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Add Button */}
          <button 
            onClick={handleAddCombo}
            className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            <Plus className="w-5 h-5 mr-2" />
            Thêm Combo Mới
          </button>
        </div>
      </div>

      {/* Grid View */}
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCombos.map((combo) => (
            <div key={combo.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              {/* Image */}
              <div className="relative h-48 bg-gray-100">
                <img
                  src={combo.image}
                  alt={combo.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-800 mb-2">{combo.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{combo.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-primary-600">
                    {formatPrice(combo.price)}
                  </span>
                  <div className="flex items-center space-x-2">
                    <button 
                      onClick={() => handleEditCombo(combo)}
                      className="p-2 text-primary-600 hover:bg-primary-50 rounded"
                    >
                      <Edit className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => handleDeleteCombo(combo)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredCombos.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            Không tìm thấy combo nào
          </div>
        )}
      </div>

      {/* Combo Form Modal */}
      <ComboForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        combo={selectedCombo}
      />
    </div>
  );
};

export default ComboList;
