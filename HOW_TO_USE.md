# 🏥 KMP Pharmacy System - Complete Working Guide

## 🔐 Login Credentials (Plain Text - No Encryption)

### Admin Account
- **Email:** admin@pharmacy.com
- **Password:** password123

### Customer Accounts
- **Email:** user@pharmacy.com | **Password:** password456
- **Email:** customer2@pharmacy.com | **Password:** password789
- **Email:** customer3@pharmacy.com | **Password:** password789
- **Email:** customer4@pharmacy.com | **Password:** password789

### Driver Accounts
- **Driver ID:** DRV001 | **Password:** driver123
- **Driver ID:** DRV002 | **Password:** driver124
- **Driver ID:** DRV003 | **Password:** driver125
- **Driver ID:** DRV004 | **Password:** driver126

### Employee Accounts (Login with Email & NIC)
- **Email:** employee1@pharmacy.com | **NIC:** 12345678901234
- **Email:** employee2@pharmacy.com | **NIC:** 12345678901235
- **Email:** employee3@pharmacy.com | **NIC:** 12345678901236
- **Email:** employee4@pharmacy.com | **NIC:** 12345678901237
- **Email:** employee5@pharmacy.com | **NIC:** 12345678901238

---

## 🚀 How to Use the System

### **STEP 1: Access the Application**
Open your browser and go to: **http://localhost:5173/**

---

## 👤 **Customer Journey** (Normal User Experience)

### 1. **Sign Up/Sign In**
- Click on "Sign In" button on home page
- Enter email and password (or sign up if new user)
- After login, you're redirected to your profile

### 2. **Browse Medicines**
- Navigate to **Inventory/Medicines** section
- Browse 15 available medicines:
  - Pain Relief (Paracetamol, Ibuprofen, Aspirin)
  - Antibiotics (Amoxicillin, Antibiotic Cream)
  - Vitamins (Vitamin C, Multivitamin)
  - Medical Devices (Blood Pressure Monitor, Glucose Meter)
  - And more...

### 3. **Upload Prescription**
- Click "Upload Prescription" button on home page
- Fill prescription form with:
  - Patient name
  - Doctor name
  - Upload prescription image
  - Add medicines needed
  - Delivery address

### 4. **View Order History**
- Go to "Order History" page
- See all past orders
- Track order status (Pending, Processing, Delivered)

### 5. **Make Payment**
- Go to "Payment Details" page
- Enter payment information
- Confirm order payment

### 6. **Submit Feedback**
- Navigate to "Feedback" section
- Rate your experience
- Write comments about service
- Submit feedback for admin review

---

## 👨‍💼 **Admin Journey** (Full System Control)

### 1. **Admin Dashboard**
- Login with admin@pharmacy.com / password123
- View dashboard with:
  - Total users count
  - Total orders
  - Revenue statistics
  - Low stock alerts
  - Recent activities

### 2. **User Management**
- Navigate to **User Management** in sidebar
- View all registered users in table
- Create new users manually
- Update user information
- Delete users if needed
- Export user data

### 3. **Inventory Management**
- Click **Inventory Management** in sidebar

**View All Medicines:**
- See all 15 medicines with:
  - Name, Price, Quantity
  - Supplier, Expiry Date
  - Storage conditions
  - Current status

**Add New Medicine:**
- Click "Create Inventory Item"
- Fill form:
  - Medicine Name
  - Price & Quantity
  - Supplier name
  - Manufacture & Expiry dates
  - Storage conditions
  - Medicine type
  - Upload medicine image
- Submit to add to inventory

**Update Medicine:**
- Click edit icon on medicine
- Modify details
- Save changes

**Supply Requests:**
- Click "Supply Request Form"
- Request more stock from suppliers
- Track supply order status

### 4. **Supplier Management**
- Click **Supplier Management**

**View Suppliers:**
- See all 4 suppliers:
  - Supplier1 Ltd (Karachi)
  - Supplier2 Inc (Lahore)
  - Supplier3 Pharma (Islamabad)
  - Global Medicine Co (Peshawar)

**Add New Supplier:**
- Click "Create Suppliers"
- Enter: Name, Email, Phone, Address
- Submit

**Manage Orders:**
- Click "Orders" tab
- View all supplier orders
- Track delivery status
- Mark as received

### 5. **Prescription Management**
- Navigate to **Prescription Management**

**View All Prescriptions:**
- See uploaded prescriptions from customers
- Filter by status (Pending, Verified, Completed)

**Assign to Pharmacist:**
- Click "Assign Prescriptions"
- Select prescription
- Assign to available pharmacist (employee)
- Pharmacist verifies and processes

**Create Prescription (Admin):**
- Click "Prescription Form"
- Fill patient details
- Add medicines
- Submit

### 6. **Promotion Management**
- Click **Promotion Management**

**Create Promotions:**
- Click "Create Promotions"
- Add:
  - Promotion title
  - Description
  - Discount percentage
  - Start & End dates
  - Applicable medicines
- Publish promotion

**View Active Promotions:**
- See all running promotions
- Edit or delete promotions
- View promotion analytics

**Manage Feedback:**
- Click "Manage Feedbacks"
- Read customer feedback
- Respond to complaints
- Delete spam feedback

### 7. **Delivery Management**
- Navigate to **Delivery Management**

**Driver Management:**
- **View All Drivers:**
  - See 4 drivers with vehicle details
  - Check availability status
  
- **Add New Driver:**
  - Click "Create Driver"
  - Fill: Name, License, Vehicle details, Contact
  - Set availability
  - Submit

- **Update Driver:**
  - Edit driver information
  - Change availability status
  - Update vehicle details

**Task Management:**
- **Create Delivery Task:**
  - Click "Create Delivery Task"
  - Select driver from available list
  - Add order details
  - Set pickup & delivery address
  - Assign priority
  - Submit

- **Track Deliveries:**
  - View all delivery tasks
  - See status: Assigned, In Transit, Delivered
  - Update task status
  - View delivery history

### 8. **Employee Management**
- Click **Employee Management**

**View Employees:**
- See all 5 employees:
  - 3 Pharmacists
  - 1 Manager
  - 1 Delivery Coordinator

**Add Employee:**
- Click "Create Employee"
- Enter: Name, Email, NIC, DOB
- Set: Position, Department, Gender
- Submit

**Manage Leave & Salary:**
- View employee leave requests
- Approve/reject leaves
- Manage salary records
- Generate payslips

---

## 🚗 **Driver Journey** (Delivery Personnel)

### 1. **Driver Login**
- Go to **Driver Sign In** page
- Enter Driver ID (e.g., DRV001)
- Enter password (driver123)

### 2. **View Assigned Tasks**
- See all delivery tasks assigned to you
- View: Order details, Pickup location, Delivery address
- Priority level (High, Medium, Low)

### 3. **Update Task Status**
- Mark task as "Picked Up" when collected
- Update to "In Transit" while delivering
- Change to "Delivered" after completion
- Add delivery notes if needed

### 4. **Driver Profile**
- View your profile information
- See vehicle details
- Check license validity
- View delivery history & performance

---

## 👔 **Employee Journey** (Pharmacist/Staff)

### 1. **Employee Login**
- Navigate to Employee Login page
- Enter Email and NIC number
- Access employee portal

### 2. **View Assigned Prescriptions**
- See prescriptions assigned to you
- Check medicine requirements
- Verify prescription validity

### 3. **Process Orders**
- Check medicine availability in inventory
- Prepare order for packaging
- Mark prescription as "Processed"
- Notify delivery team

### 4. **Inventory Tasks**
- Update stock after dispensing
- Report low stock to admin
- Check expiry dates
- Manage storage

---

## 📊 **Key Features & Workflows**

### **Complete Order Flow:**
1. Customer uploads prescription
2. Admin/Pharmacist reviews prescription
3. Prescription assigned to pharmacist
4. Pharmacist verifies & prepares medicines
5. Order created in system
6. Delivery task assigned to driver
7. Driver picks up order
8. Driver delivers to customer
9. Customer pays & receives order
10. Customer submits feedback

### **Inventory Management Flow:**
1. Admin monitors stock levels
2. Low stock alert generated
3. Admin creates supply request
4. Supplier receives order
5. Supplier delivers medicines
6. Admin updates inventory
7. Stock levels updated

### **Promotion Flow:**
1. Admin creates promotion campaign
2. Sets discount & validity period
3. Promotion displayed to customers
4. Customers see discounted prices
5. Admin tracks promotion effectiveness

---

## 🎯 **Available Data in System**

### **15 Medicines:**
| Medicine | Price | Stock | Type |
|----------|-------|-------|------|
| Paracetamol 500mg | 50 | 500 | Pain Relief |
| Amoxicillin 250mg | 150 | 300 | Antibiotic |
| Ibuprofen 400mg | 80 | 400 | Pain Relief |
| Aspirin 100mg | 45 | 250 | Pain Relief |
| Cough Syrup 200ml | 120 | 150 | Cough Medicine |
| Antibiotic Cream 30g | 200 | 180 | Topical |
| Vitamin C 1000mg | 95 | 600 | Vitamin |
| Multivitamin Capsules | 180 | 400 | Vitamin |
| Antacid Tablets | 65 | 320 | Digestive |
| Pain Relief Gel 50g | 140 | 210 | Topical |
| Allergy Relief Tablet | 75 | 280 | Allergy |
| Flu Medicine 100ml | 130 | 190 | Cold & Flu |
| Blood Pressure Monitor | 2500 | 50 | Device |
| Glucose Meter Strips | 350 | 100 | Device |
| Insulin Injection 10ml | 450 | 75 | Injectable |

---

## 🔧 **System Access Points**

- **Frontend URL:** http://localhost:5173/
- **Backend API:** http://localhost:3000/
- **Database:** MongoDB at localhost:27017/kmp-pharmacy

---

## ✅ **Quick Test Scenarios**

### Test 1: Customer Order
1. Login as user@pharmacy.com / password456
2. Upload prescription
3. View in admin panel
4. Assign to pharmacist
5. Create delivery task
6. Driver completes delivery

### Test 2: Inventory Management
1. Login as admin
2. Add new medicine
3. Create supply request
4. Update stock levels
5. Check expiry alerts

### Test 3: Promotion Campaign
1. Login as admin
2. Create 20% discount promotion
3. View as customer
4. Check discounted prices

---

## 📝 **Important Notes**

⚠️ **Security:** Passwords are stored as plain text (not recommended for production)
✅ **Database:** All data persists in MongoDB
🔄 **Real-time:** Changes reflect immediately across system
📱 **Responsive:** Works on desktop, tablet, and mobile

---

## 🎓 **System Learning Paths**

**For Beginners:** Start as Customer → Understand order flow
**For Managers:** Use Admin account → Explore all features
**For Developers:** Check API endpoints → Understand data flow

Enjoy exploring the KMP Pharmacy System! 🚀
