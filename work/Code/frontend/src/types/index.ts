// Product Types
export interface Product {
  id: string;
  name: string;
  category: 'Bắp' | 'Nước' | 'Snack';
  price: number;
  image?: string;
  recipe?: RecipeItem[];
}

export interface RecipeItem {
  id: string;
  materialId: string;
  materialName: string;
  stockUnit: string;
  quantity: number;
  usageUnit: string;
}

// Combo Types
export interface Combo {
  id: string;
  name: string;
  price: number;
  description: string;
  image?: string;
  components: ComboComponent[];
}

export interface ComboComponent {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  allowSubstitution: boolean;
}

// Inventory Types
export interface Material {
  id: string;
  name: string;
  unit: string;
  currentStock: number;
  minStock: number;
  status: 'normal' | 'low' | 'out';
}

export interface ImportNote {
  id: string;
  code: string;
  date: string;
  supplierId: string;
  supplierName: string;
  status: 'draft' | 'completed';
  totalAmount: number;
  items: ImportNoteItem[];
}

export interface ImportNoteItem {
  id: string;
  materialId: string;
  materialName: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  expiryDate?: string;
  lotNumber?: string;
  totalPrice: number;
}

export interface Supplier {
  id: string;
  name: string;
  address: string;
  phone: string;
}

export interface StockTransaction {
  id: string;
  materialId?: string;
  date: string;
  type: 'Nhập' | 'Bán' | 'Hủy';
  referenceCode: string;
  quantity: number;
  balance: number;
  note?: string;
}
