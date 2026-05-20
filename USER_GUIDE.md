# KMP Pharmacy - Complete User Guide

## 🚀 Getting Started

### Default Login Credentials

The system comes pre-seeded with sample data. Use these credentials to access different roles:

#### **Customer/User Account**
- **Email:** `user@pharmacy.com`
- **Password:** `password456`
- **Role:** Customer

#### **Admin Account**
- **Email:** `admin@pharmacy.com`
- **Password:** `password123`
- **Role:** Admin

#### **Employee Account**
- **Email:** `employee1@pharmacy.com`
- **NIC:** `12345678901234`
- **Position:** Pharmacist
- **Email:** `employee2@pharmacy.com`
- **NIC:** `12345678901235`
- **Position:** Manager

#### **Driver Account**
- **Driver ID:** DRV001
- **Name:** Ahmed Ali
- **Password:** `driver123`
- **Driver ID:** DRV002
- **Name:** Hassan Khan
- **Password:** `driver124`

---

## 📱 System Features & Functionalities

### 1. **User Management** 👥
**For Customers:**
- **Sign Up** - Create new customer account
- **Sign In** - Login to customer portal
- **Profile Management** - View and update personal profile
- **Order History** - Track all past orders and prescriptions
- **Payment Details** - Manage payment methods and billing information

**For Admins:**
- **User Table** - View all registered users
- **User Management** - Create, update, delete customer accounts
- **Monitor User Activities** - Track user interactions

---

### 2. **Prescription Management** 💊
**Available Pages:**
- **Prescription Form** - Upload prescription images/documents
- **Create Prescription** - Admin creates prescriptions in system
- **Prescription Management** - View all prescriptions
- **Assign Prescriptions** - Assign prescriptions to employees
- **View Prescription Details** - Check specific prescription information
- **Update Prescriptions** - Modify prescription details

**Functionality:**
- Upload and store prescription documents
- Assign pharmacists to verify prescriptions
- Track prescription fulfillment status
- Generate reports on prescription trends

---

### 3. **Inventory Management** 📦
**Available Pages:**
- **Inventory Dashboard** - Overview of all medicines
- **Create Inventory Item** - Add new medicines to stock
- **Inventory Management** - View all medicines with details
- **Update Inventory** - Modify medicine details and pricing
- **Supply Request Form** - Request supply from suppliers

**Features:**
- Track medicine stock levels
- Monitor expiry dates automatically
- View medicine pricing and supplier information
- Create low-stock alerts
- Manage stock entry and exit

**Sample Medicines in Database:**
- Paracetamol (500 units @ 50 each)
- Amoxicillin (300 units @ 150 each)
- Ibuprofen (400 units @ 80 each)

---

### 4. **Supplier Management** 🏭
**Available Pages:**
- **Create Suppliers** - Add new medicine suppliers
- **Supplier Table** - View all suppliers
- **Supplier Management** - Manage supplier details
- **Orders** - View and manage supplier orders
- **Update Supplier** - Modify supplier information

**Features:**
- Maintain supplier contact database
- Track supply orders
- Monitor delivery schedules
- Manage supplier pricing agreements

**Sample Suppliers:**
- Supplier1 Ltd (Karachi)
- Supplier2 Inc (Lahore)

---

### 5. **Promotion Management** 🎉
**Available Pages:**
- **Create Promotions** - Design new promotional campaigns
- **Promotions Table** - View all active promotions
- **Promotions Page** - Customer view of promotions
- **Manage Feedbacks** - Handle customer feedback
- **Feedback Management** - Admin panel for feedback

**Features:**
- Create discount campaigns
- Set promotion dates and limits
- Track promotion effectiveness
- Collect and manage customer feedback
- View promotion analytics

---

### 6. **Delivery Management** 🚚
**For Drivers:**
- **Driver Sign In** - Driver login portal
- **Driver Profile** - View driver information
- **Driver Tasks** - View assigned delivery tasks
- **Task Status Updates** - Update delivery status in real-time

**For Admin/Managers:**
- **Create Drivers** - Add new delivery drivers to system
- **Driver Management** - Manage all drivers
- **Driver Table** - View driver list
- **Create Delivery Tasks** - Assign delivery orders
- **Delivery Task Management** - Track all delivery tasks
- **Task Status Tracking** - Monitor delivery progress
- **Update Tasks** - Modify task details

**Sample Drivers:**
- Ahmed Ali (Status: Available)
- Hassan Khan (Status: Available)

---

### 7. **Employee Management** 👔
**Available Pages:**
- **Create Employees** - Hire new staff members
- **Employee Management** - Manage all employees
- **Employee Login** - Employee portal login
- **Update Employees** - Modify employee details

**Features:**
- Manage employee records
- Track employee positions and departments
- Monitor employee leave and attendance
- Manage employee salary information
- Assign employees to tasks

**Sample Employees:**
- Fatima Ahmed (Pharmacist - Sales)
- Ali Hassan (Manager - Operations)

---

### 8. **Admin Dashboard** 📊
**Features:**
- Overview statistics of the entire system
- User count and activity metrics
- Order and delivery status
- Revenue and sales charts
- Inventory levels and alerts
- Recent activity logs

---

## 🔐 User Roles & Permissions

### **Customer/User Role**
✅ Can:
- Browse and search medicines
- View promotions
- Upload prescriptions
- View order history
- Update profile
- Submit feedback
- Pay for orders

❌ Cannot:
- Access admin features
- Manage inventory
- View analytics

### **Admin Role**
✅ Can:
- Access all features
- Create/update/delete items
- Manage users, employees, drivers
- View analytics and reports
- Approve orders
- Create promotions
- Manage payment records

### **Employee/Pharmacist Role**
✅ Can:
- View assigned prescriptions
- Process medicine requests
- Update prescription status
- Manage assigned tasks
- View inventory

### **Driver Role**
✅ Can:
- View assigned delivery tasks
- Update delivery status
- View delivery location
- Contact support

---

## 💰 Payment Management
- Track all transactions
- View payment history
- Manage payment methods
- Generate payment reports
- Process refunds
- Invoice generation

---

## 📈 Key Data in Database

### **Inventory (Pre-seeded)**
| Medicine | Quantity | Price | Supplier | Expiry |
|----------|----------|-------|----------|--------|
| Paracetamol | 500 | 50 | Supplier1 | 2026-12-31 |
| Amoxicillin | 300 | 150 | Supplier2 | 2026-06-30 |
| Ibuprofen | 400 | 80 | Supplier1 | 2026-09-15 |

### **Suppliers (Pre-seeded)**
| Name | Location | Email |
|------|----------|-------|
| Supplier1 Ltd | Karachi | supplier1@company.com |
| Supplier2 Inc | Lahore | supplier2@company.com |

---

## 🔄 Typical Workflow

### **For a Customer:**
1. Sign up / Sign in
2. Browse medicines
3. Upload prescription
4. Select medicines
5. Add to cart
6. Proceed to payment
7. Provide delivery address
8. Track delivery status
9. Receive order
10. Submit feedback

### **For an Admin:**
1. Log in with admin account
2. View dashboard
3. Manage inventory levels
4. Create promotions
5. Monitor deliveries
6. View payments and reports
7. Manage staff and drivers

### **For a Delivery Driver:**
1. Sign in as driver
2. View assigned tasks
3. Navigate to pickup location
4. Confirm medicine package
5. Deliver to customer
6. Get signature/confirmation
7. Update task status to "Delivered"

---

## 🛠️ API Integration

**Backend Base URL:** `http://localhost:3000`

### Key API Endpoints:
- `POST /api/auth/signup` - User registration
- `POST /api/auth/signin` - User login
- `GET /api/users` - Get all users
- `POST /api/inventory` - Create inventory item
- `GET /api/inventory` - Get all medicines
- `POST /api/supplier` - Create supplier
- `GET /api/suppliers` - Get all suppliers
- `POST /api/prescription` - Create prescription
- `GET /api/prescriptions` - Get all prescriptions
- `POST /api/driver` - Create driver
- `GET /api/drivers` - Get all drivers
- `POST /api/task` - Create delivery task
- `GET /api/tasks` - Get all tasks
- `POST /api/promotion` - Create promotion
- `GET /api/promotions` - Get all promotions

---

## 📞 Support & Troubleshooting

### **If MongoDB connection fails:**
```powershell
mongod --dbpath "C:\Users\mtaha\Desktop\Talal\KMP-Pharmacy-main\mongodb_data"
```

### **If frontend crashes:**
- Clear browser cache
- Check console for errors
- Ensure backend server is running

### **If backend crashes:**
- Check MongoDB is running
- Verify connection string
- Check error logs in terminal

---

## 🚀 Start Command

```bash
# Terminal 1 - Start MongoDB
mongod --dbpath "C:\Users\mtaha\Desktop\Talal\KMP-Pharmacy-main\mongodb_data"

# Terminal 2 - Seed database (first time only)
cd server
npm run seed

# Terminal 3 - Start backend server
cd server
npm run dev

# Terminal 4 - Start frontend
cd client
npm run dev

# Access the app at: http://localhost:5173/
```

---

## 📝 Notes
- All passwords are stored as plain text (not recommended for production)
- Modify seed data as needed before running
- Database data persists in `mongodb_data` folder
- Backend server runs on port 3000
- Frontend runs on port 5173
