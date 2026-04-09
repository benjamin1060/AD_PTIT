# PROMPT TẠO GIAO DIỆN UI - MODULE QUẢN LÝ F&B RẠP CHIẾU PHIM

## 1. Phong cách chung (Design System)
**Context:** Admin Dashboard for Cinema Management System.
**Style:** Modern, Professional, Clean, Flat Design.
**Color Palette:** White background, Sidebar dark blue/black, Accent color Blue (primary buttons) and Red (alerts/delete).
**Layout:** Left Sidebar navigation (Menu), Top Header (User profile, Notifications), Main Content Area (Right side).

---

## 2. Prompt cho Use Case 1: Quản lý Sản phẩm & Định mức

### Màn hình 1.1: Danh sách Sản phẩm (Product List)
**Prompt:**
> A high-fidelity UI mockup of a "Product Management" screen in a web admin dashboard.
> **Layout:**
> - **Sidebar:** Menu items including "Dashboard", "Ticket Sales", "F&B Management" (Active), "Inventory", "Reporting".
> - **Main Content Area:**
>   - **Header:** Title "Danh sách Sản phẩm F&B".
>   - **Toolbar:** A search bar ("Tìm theo tên..."), A filter dropdown ("Loại: Tất cả/Bắp/Nước"), and a primary blue button "+ Thêm Sản phẩm".
>   - **Data Table:** A clean table with columns: Image (thumbnail), Product Name, Category, Price, Status (Active/Inactive badge), Actions (Edit icon, Delete icon).
>   - **Sample Data:** Rows showing "Bắp Phô mai Lớn" (Price: 55,000đ), "Pepsi Vừa" (Price: 35,000đ), "Snack Khoai tây" (Price: 25,000đ).
> **Style:** Minimalist, readable fonts, soft shadows.

### Màn hình 1.2: Form Thêm/Sửa Sản phẩm (Add Product Form with Recipe Tab)
**Prompt:**
> A UI mockup of a modal or detailed screen for "Add New Product".
> **Layout:**
> - **Header:** Title "Thêm Sản phẩm Mới".
> - **Tabs:** Two tabs at the top: "Thông tin chung" (Active) and "Định mức Nguyên liệu" (Inactive).
> - **Form Fields (General Info):**
>   - "Tên sản phẩm" (Input field).
>   - "Giá bán" (Input field with currency suffix 'VNĐ').
>   - "Loại sản phẩm" (Dropdown: Bắp, Nước, Snack).
>   - "Ảnh minh họa" (Image upload area with a placeholder).
>   - "Trạng thái" (Toggle switch or Checkbox: "Đang kinh doanh").
> - **Footer:** "Hủy bỏ" (Gray button) and "Tiếp tục / Lưu" (Blue button).

### Màn hình 1.3: Cấu hình Định mức (Recipe Configuration Tab)
**Prompt:**
> A UI mockup of the "Recipe Configuration" tab within the Product Edit screen.
> **Layout:**
> - **Tabs:** "Thông tin chung" (Inactive), "Định mức Nguyên liệu" (Active).
> - **Content:**
>   - **Top Section:** A search box "Tìm nguyên liệu kho..." with a 'Plus' button.
>   - **Middle Section (Recipe Table):** A table listing ingredients for this product.
>     - **Columns:** "Tên Nguyên liệu", "Đơn vị kho", "Số lượng tiêu hao" (Editable input box), "Đơn vị dùng", "Hành động" (Delete icon).
>     - **Sample Data:**
>       - Row 1: "Ngô hạt Mỹ" | Kho: Kg | Input: 150 | Dùng: Gram.
>       - Row 2: "Hộp giấy L" | Kho: Cái | Input: 1 | Dùng: Cái.
> - **Footer:** "Lưu & Kích hoạt" (Primary Blue Button).

---

## 3. Prompt cho Use Case 2: Quản lý Combo

### Màn hình 2.1: Danh sách Combo (Combo List)
**Prompt:**
> A UI mockup of a "Combo Management" screen.
> **Layout:**
> - **Header:** Title "Quản lý Combo & Khuyến mãi".
> - **Toolbar:** "Tìm kiếm Combo", Button "+ Thêm Combo Mới".
> - **Grid/Card View:** Displaying combos as cards or list items.
>   - **Card Content:** Combo Image, Combo Name (e.g., "Combo Couple"), Price (e.g., "99,000đ"), Description ("2 Pepsi + 1 Bắp Lớn"), Status Badge (Active - Green).
>   - **Actions:** "Chỉnh sửa", "Ngừng bán".

### Màn hình 2.2: Form Cấu hình Combo - Bước 2 (Combo Components)
**Prompt:**
> A UI mockup of a "Configure Combo Components" screen (Step 2 of Wizard).
> **Layout:**
> - **Header:** "Cấu hình Thành phần Combo: Combo Couple".
> - **Split Layout (Left & Right):**
>   - **Left Panel (Source):** List of single products available to add. Search bar at top. Items: "Pepsi L", "7Up L", "Bắp Ngọt", "Bắp Phô mai". Each item has a "+" button.
>   - **Right Panel (Selected Components):** A list of items added to the combo.
>     - **Item 1:** "Nước ngọt L" (Qty: 2). Beneath it, a link/dropdown: "Cho phép đổi món? (Yes)".
>     - **Item 2:** "Bắp Ngọt L" (Qty: 1). Beneath it, "Cho phép đổi vị? (Yes) - Phụ thu: 5,000đ".
> - **Footer:** "Quay lại" (Gray), "Lưu Combo" (Blue).

---

## 4. Prompt cho Use Case 3: Quản lý Nhập hàng (Import) - *Quan trọng*

### Màn hình 3.1: Dashboard Kho & Cảnh báo (Inventory Dashboard)
**Prompt:**
> A comprehensive UI mockup of the "Inventory Management Dashboard".
> **Layout:**
> - **Section 1 (Top - Alerts Area):** Title "Cảnh báo Tồn kho (Low Stock Alerts)".
>   - Displaying 3-4 **Red Alert Cards** horizontally.
>   - **Card Content:** Icon (Warning triangle), Material Name ("Bắp Mỹ"), Current Stock ("5 kg"), Min Stock ("20 kg"), Text color Red.
> - **Section 2 (Bottom - Import History):** Title "Lịch sử Nhập hàng".
>   - **Table:** Columns for "Mã Phiếu" (PN001), "Ngày nhập", "Nhà cung cấp" (CocaCola VN), "Tổng tiền", "Trạng thái" (Hoàn tất - Green / Nháp - Gray).
> - **Action Button:** Floating or Top-right button "Tạo Phiếu Nhập Mới" (Highlighted).

### Màn hình 3.2: Form Tạo Phiếu Nhập (Create Import Note)
**Prompt:**
> A UI mockup of a detailed "Create Import Note" screen.
> **Layout:**
> - **Header:** "Tạo Phiếu Nhập Kho - Mã: PN#New".
> - **Top Section (General Info):**
>   - "Ngày nhập": Date picker (Today).
>   - "Nhà Cung Cấp": A large searchable Dropdown. Next to it, a small "+" button (to add new supplier).
>   - **Supplier Info Panel:** A gray box below showing "Địa chỉ:..." and "SĐT:..." (auto-filled).
> - **Middle Section (Input Area):**
>   - A row of inputs: "Tìm Nguyên liệu" (Search box), "Số lượng" (Input), "Đơn giá" (Input), "Hạn sử dụng" (Date), "Số lô" (Input).
>   - Button "Thêm dòng".
> - **Bottom Section (Detail Table):**
>   - A table showing added items. Columns: "Tên hàng", "ĐVT", "SL", "Đơn giá", "Thành tiền", "HSD".
>   - **Total Row:** "Tổng cộng: 5,000,000 VNĐ".
> - **Footer Actions:** "Lưu Nháp" (Secondary), "Lưu & Nhập Kho" (Primary Blue).

### Màn hình 3.3: Popup Lịch sử Thẻ kho (Stock Card Popup)
**Prompt:**
> A UI mockup of a Modal Popup window titled "Thẻ Kho: Bắp Mỹ".
> **Content:**
> - **Header Info:** "Tồn hiện tại: 5kg", "Định mức: 20kg".
> - **Table:** A dense history table.
>   - **Columns:** "Ngày giờ", "Loại giao dịch" (Nhập / Bán / Hủy), "Số chứng từ", "Biến động" (+100 / -2), "Tồn cuối".
>   - **Rows:** Show a mix of "Nhập từ NCC A (+50)", "Bán hàng POS (-5)", "Xuất hủy (-1)".
> **Style:** Overlay on top of the dashboard, clean and data-heavy.


**UI Design for "View Low Stock Alert Details" - Modal State**

**Context:** A Web Admin Dashboard for Cinema Inventory.
**Visual State:** A Modal/Popup window is open over the main dashboard (background is dimmed/blurred).

**UI Design for "View Low Stock Alert Details" - Modal State**

**Context:** A Web Admin Dashboard for Cinema Inventory.
**Visual State:** A Modal/Popup window is open over the main dashboard (background is dimmed/blurred).

**Main Modal Content (Center Focus):**
- **Header:** Title "⚠️ Stock Alert: American Corn Seeds" (Bold, Red Text). Close button (X) on top right.
- **Summary Section:**
  - "Current Stock: 5 kg" (Large Red Text).
  - "Minimum Level: 20 kg" (Gray Text).
  - "Status: CRITICAL LOW" (Red Badge).
- **History Table (Traceability):** A compact table showing recent transactions to explain the drop.
  - Row 1: "25/11 - Import from Supplier A | +50 kg" (Green).
  - Row 2: "26/11 - Sold (Ticket Counter) | -10 kg" (Black).
  - Row 3: "27/11 - Waste/Damaged | -2 kg" (Red).
- **Footer Actions:** Button "Create Import Order Now" (Primary Blue), Button "Close" (Gray).

**Style:** Clean, high contrast, flat design. Primary color Blue, Alert color Red.

**UI Design for "Create Import Note" - Selecting Supplier State**

**Context:** A Form screen for creating a new inventory purchase order.
**Visual State:** The user is interacting with the "Supplier" dropdown menu.

**Screen Layout:**
- **Header:** "Create New Import Note #PN-2023-009".
- **Form Area:**
  - Field "Date": Auto-filled "Today".
  - **Field "Supplier" (FOCUS HERE):** The dropdown is currently OPEN (Expanded).
    - **Dropdown Items:**
      1. "CocaCola Vietnam (Official)" [Hover/Selected Effect].
      2. "Pepsico Distributors".
      3. "Local Corn Supplier".
      4. "Cinestar Snacks Ltd."
    - **Action inside Dropdown:** A distinct button at the bottom "+ Create New Supplier".
  - **Supplier Info Preview:** A placeholder box below showing "Address: [Select Supplier to view]".

**Visual Details:**
- The "Supplier" input field has a blue border (active state).
- Dropdown menu has a shadow to lift it off the page.

**UI Design for "Add Product to Import Note" - Active Input State**

**Context:** The middle section of the Import Note creation screen.
**Visual State:** User has filled in data for a product and is about to click "Add".

**Component Details:**
1. **Input Row (Active Area):**
   - "Search Material": Filled with "Paper Cup (Size L)".
   - "Quantity": Filled with "5". Unit label: "Box (1000 pcs)".
   - "Unit Price": Filled with "200,000".
   - "Total": Auto-calculated "1,000,000".
   - "Expiry Date": Filled with "31/12/2025".
   - **Button "Add Item":** High contrast, Solid Blue, maybe a mouse cursor hovering over it.

2. **Data Table (Below Input):**
   - Header: Item Name | Qty | Price | Total | Expiry.
   - Row 1 (Existing): "Popcorn Kernels" | 2 Bags | 500,000 | 1,000,000 | 20/10/2024.
   - Row 2 (Existing): "Caramel Syrup" | 5 Bottles | 100,000 | 500,000 | 15/11/2024.

**Style:** The Input Row should look distinct (maybe a light blue background or border) to separate it from the list of added items.

