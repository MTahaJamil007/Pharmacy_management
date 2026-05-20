# MongoDB Setup Instructions

## 1. Start MongoDB with Custom Data Directory

Use this command to start MongoDB with the data stored in the `mongodb_data` folder:

**On Windows (PowerShell):**
```powershell
mongod --dbpath "C:\Users\mtaha\Desktop\Talal\KMP-Pharmacy-main\mongodb_data"
```

**On Windows (Command Prompt):**
```cmd
mongod --dbpath C:\Users\mtaha\Desktop\Talal\KMP-Pharmacy-main\mongodb_data
```

**On Mac/Linux:**
```bash
mongod --dbpath /path/to/KMP-Pharmacy-main/mongodb_data
```

## 2. Seed Initial Data

After MongoDB is running in another terminal, run:

```bash
cd server
npm run seed
```

This will create the following collections with sample data:
- **Users** (admin and customer)
- **Drivers** (2 sample drivers)
- **Employees** (pharmacist and manager)
- **Inventory** (medicines with stock details)
- **Suppliers** (medicine suppliers)

## 3. Start the Server

```bash
cd server
npm run dev
```

The server will connect to `mongodb://localhost:27017/kmp-pharmacy`

## Database Structure

The database uses the following collections:
- `users` - System users and customers
- `drivers` - Delivery drivers
- `employees` - Staff members
- `inventory` - Medicine stock
- `prescriptions` - Customer prescriptions
- `suppliers` - Medicine suppliers
- `tasks` - Delivery tasks
- `payments` - Payment records
- And more...

## Notes

- All data is stored in the `mongodb_data` folder at the project root
- This folder is separate from the application code and can be backed up independently
- You can delete `mongodb_data` to reset the database
- MongoDB must be installed on your system. Download from https://www.mongodb.com/try/download/community
