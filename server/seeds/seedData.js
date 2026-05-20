import mongoose from "mongoose";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, "../.env") });

// Import your models here
import User from "../models/user.model.js";
import Driver from "../models/driver.model.js";
import Employee from "../models/employee.model.js";
import Inventory from "../models/inventory.model.js";

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO);

    // Clear existing data
    await User.deleteMany({});
    await Driver.deleteMany({});
    await Employee.deleteMany({});
    await Inventory.deleteMany({});

    // Sample Users
    const users = await User.insertMany([
      {
        username: "admin_user",
        email: "admin@pharmacy.com",
        password: "password123",
        phonenumber: "0300000000",
        address: "123 Main St, Karachi",
      },
      {
        username: "customer_user",
        email: "user@pharmacy.com",
        password: "password456",
        phonenumber: "0311111111",
        address: "456 Oak Ave, Lahore",
      },
      {
        username: "ahmed_khan",
        email: "customer2@pharmacy.com",
        password: "password789",
        phonenumber: "0312222222",
        address: "789 Pine St, Islamabad",
      },
      {
        username: "zainab_ali",
        email: "customer3@pharmacy.com",
        password: "password789",
        phonenumber: "0313333333",
        address: "321 Elm Ave, Peshawar",
      },
      {
        username: "fatima_khan",
        email: "customer4@pharmacy.com",
        password: "password789",
        phonenumber: "0314444444",
        address: "654 Maple Dr, Rawalpindi",
      },
    ]);

    // Sample Drivers
    const drivers = await Driver.insertMany([
      {
        driverId: "DRV001",
        driverName: "Ahmed Ali",
        driverLicense: "DL-001-2025",
        vehicleModel: "Toyota Hiace",
        availabilty: "available",
        contactNo: 3001234567,
        vehicleLicense: "VL-001-2025",
        licenseValidity: "2025-12-31",
        password: "driver123",
      },
      {
        driverId: "DRV002",
        driverName: "Hassan Khan",
        driverLicense: "DL-002-2025",
        vehicleModel: "Suzuki Van",
        availabilty: "available",
        contactNo: 3009876543,
        vehicleLicense: "VL-002-2025",
        licenseValidity: "2025-11-30",
        password: "driver124",
      },
      {
        driverId: "DRV003",
        driverName: "Muhammad Hassan",
        driverLicense: "DL-003-2025",
        vehicleModel: "Honda Civic",
        availabilty: "available",
        contactNo: 3004445555,
        vehicleLicense: "VL-003-2025",
        licenseValidity: "2025-10-31",
        password: "driver125",
      },
      {
        driverId: "DRV004",
        driverName: "Usman Ahmed",
        driverLicense: "DL-004-2025",
        vehicleModel: "Hyundai Grand i10",
        availabilty: "available",
        contactNo: 3008888888,
        vehicleLicense: "VL-004-2025",
        licenseValidity: "2025-09-30",
        password: "driver126",
      },
    ]);

    // Sample Employees
    const employees = await Employee.insertMany([
      {
        empId: "EMP001",
        name: "Fatima Ahmed",
        contactNo: 3005555555,
        DOB: new Date("1990-05-15"),
        address: "123 Market St, Karachi",
        email: "employee1@pharmacy.com",
        NIC: 12345678901234,
        empRole: "Pharmacist",
        maritalStatus: "Single",
        gender: "Female",
      },
      {
        empId: "EMP002",
        name: "Ali Hassan",
        contactNo: 3006666666,
        DOB: new Date("1988-08-22"),
        address: "456 Business Ave, Lahore",
        email: "employee2@pharmacy.com",
        NIC: 12345678901235,
        empRole: "Manager",
        maritalStatus: "Married",
        gender: "Male",
      },
      {
        empId: "EMP003",
        name: "Sara Khan",
        contactNo: 3007777777,
        DOB: new Date("1992-03-10"),
        address: "789 Health St, Islamabad",
        email: "employee3@pharmacy.com",
        NIC: 12345678901236,
        empRole: "Pharmacist",
        maritalStatus: "Single",
        gender: "Female",
      },
      {
        empId: "EMP004",
        name: "Usman Ahmed",
        contactNo: 3008888888,
        DOB: new Date("1985-12-01"),
        address: "321 Delivery Rd, Peshawar",
        email: "employee4@pharmacy.com",
        NIC: 12345678901237,
        empRole: "Delivery Coordinator",
        maritalStatus: "Married",
        gender: "Male",
      },
      {
        empId: "EMP005",
        name: "Aisha Malik",
        contactNo: 3009999999,
        DOB: new Date("1993-07-18"),
        address: "654 Hospital Lane, Rawalpindi",
        email: "employee5@pharmacy.com",
        NIC: 12345678901238,
        empRole: "Pharmacist",
        maritalStatus: "Single",
        gender: "Female",
      },
    ]);

    // Sample Inventory - Medicines
    const inventory = await Inventory.insertMany([
      {
        Mname: "Paracetamol 500mg",
        Mprice: 50,
        Mquantity: 500,
        Msupplier: "Supplier1",
        expirAt: new Date("2026-12-31"),
        manuAt: new Date("2024-01-01"),
        storageCondition: "Room Temperature",
        type: "Pain Relief",
        status: "In Stock",
        imageUrl: "https://via.placeholder.com/150?text=Paracetamol",
      },
      {
        Mname: "Amoxicillin 250mg",
        Mprice: 150,
        Mquantity: 300,
        Msupplier: "Supplier2",
        expirAt: new Date("2026-06-30"),
        manuAt: new Date("2023-06-01"),
        storageCondition: "Cool Dry Place",
        type: "Antibiotic",
        status: "In Stock",
        imageUrl: "https://via.placeholder.com/150?text=Amoxicillin",
      },
      {
        Mname: "Ibuprofen 400mg",
        Mprice: 80,
        Mquantity: 400,
        Msupplier: "Supplier1",
        expirAt: new Date("2026-09-15"),
        manuAt: new Date("2024-03-01"),
        storageCondition: "Room Temperature",
        type: "Pain Relief",
        status: "In Stock",
        imageUrl: "https://via.placeholder.com/150?text=Ibuprofen",
      },
      {
        Mname: "Aspirin 100mg",
        Mprice: 45,
        Mquantity: 250,
        Msupplier: "Supplier2",
        expirAt: new Date("2026-11-20"),
        manuAt: new Date("2024-05-01"),
        storageCondition: "Room Temperature",
        type: "Pain Relief",
        status: "In Stock",
        imageUrl: "https://via.placeholder.com/150?text=Aspirin",
      },
      {
        Mname: "Cough Syrup 200ml",
        Mprice: 120,
        Mquantity: 150,
        Msupplier: "Supplier1",
        expirAt: new Date("2026-08-10"),
        manuAt: new Date("2024-02-01"),
        storageCondition: "Cool Dry Place",
        type: "Cough Medicine",
        status: "In Stock",
        imageUrl: "https://via.placeholder.com/150?text=CoughSyrup",
      },
      {
        Mname: "Antibiotic Cream 30g",
        Mprice: 200,
        Mquantity: 180,
        Msupplier: "Supplier3",
        expirAt: new Date("2026-10-05"),
        manuAt: new Date("2024-04-01"),
        storageCondition: "Cool Dry Place",
        type: "Topical",
        status: "In Stock",
        imageUrl: "https://via.placeholder.com/150?text=Cream",
      },
      {
        Mname: "Vitamin C 1000mg",
        Mprice: 95,
        Mquantity: 600,
        Msupplier: "Supplier2",
        expirAt: new Date("2027-01-15"),
        manuAt: new Date("2024-01-15"),
        storageCondition: "Cool Dry Place",
        type: "Vitamin",
        status: "In Stock",
        imageUrl: "https://via.placeholder.com/150?text=VitaminC",
      },
      {
        Mname: "Multivitamin Capsules",
        Mprice: 180,
        Mquantity: 400,
        Msupplier: "Supplier1",
        expirAt: new Date("2026-12-20"),
        manuAt: new Date("2024-06-01"),
        storageCondition: "Room Temperature",
        type: "Vitamin",
        status: "In Stock",
        imageUrl: "https://via.placeholder.com/150?text=Multivitamin",
      },
      {
        Mname: "Antacid Tablets 20",
        Mprice: 65,
        Mquantity: 320,
        Msupplier: "Supplier2",
        expirAt: new Date("2026-09-30"),
        manuAt: new Date("2024-03-15"),
        storageCondition: "Room Temperature",
        type: "Digestive",
        status: "In Stock",
        imageUrl: "https://via.placeholder.com/150?text=Antacid",
      },
      {
        Mname: "Pain Relief Gel 50g",
        Mprice: 140,
        Mquantity: 210,
        Msupplier: "Supplier3",
        expirAt: new Date("2026-07-15"),
        manuAt: new Date("2024-01-20"),
        storageCondition: "Cool Dry Place",
        type: "Topical",
        status: "In Stock",
        imageUrl: "https://via.placeholder.com/150?text=RelieGel",
      },
      {
        Mname: "Allergy Relief Tablet",
        Mprice: 75,
        Mquantity: 280,
        Msupplier: "Supplier1",
        expirAt: new Date("2026-11-25"),
        manuAt: new Date("2024-05-10"),
        storageCondition: "Room Temperature",
        type: "Allergy",
        status: "In Stock",
        imageUrl: "https://via.placeholder.com/150?text=AllergyRelief",
      },
      {
        Mname: "Flu Medicine 100ml",
        Mprice: 130,
        Mquantity: 190,
        Msupplier: "Supplier2",
        expirAt: new Date("2026-08-20"),
        manuAt: new Date("2024-02-20"),
        storageCondition: "Cool Dry Place",
        type: "Cold & Flu",
        status: "In Stock",
        imageUrl: "https://via.placeholder.com/150?text=FluMedicine",
      },
      {
        Mname: "Blood Pressure Monitor",
        Mprice: 2500,
        Mquantity: 50,
        Msupplier: "Supplier3",
        expirAt: new Date("2027-06-01"),
        manuAt: new Date("2023-06-01"),
        storageCondition: "Room Temperature",
        type: "Device",
        status: "In Stock",
        imageUrl: "https://via.placeholder.com/150?text=BPMonitor",
      },
      {
        Mname: "Glucose Meter Test Strips",
        Mprice: 350,
        Mquantity: 100,
        Msupplier: "Supplier1",
        expirAt: new Date("2026-05-30"),
        manuAt: new Date("2024-05-30"),
        storageCondition: "Cool Dry Place",
        type: "Device",
        status: "In Stock",
        imageUrl: "https://via.placeholder.com/150?text=GlucoseMeter",
      },
      {
        Mname: "Insulin Injection 10ml",
        Mprice: 450,
        Mquantity: 75,
        Msupplier: "Supplier2",
        expirAt: new Date("2025-12-31"),
        manuAt: new Date("2023-12-01"),
        storageCondition: "Refrigerated",
        type: "Injectable",
        status: "In Stock",
        imageUrl: "https://via.placeholder.com/150?text=Insulin",
      },
    ]);

    console.log("\n✅ DATABASE SEEDED SUCCESSFULLY! ✅\n");
    console.log("=" .repeat(50));
    console.log(`✅ Created ${users.length} users`);
    console.log(`✅ Created ${drivers.length} drivers`);
    console.log(`✅ Created ${employees.length} employees`);
    console.log(`✅ Created ${inventory.length} medicines`);
    console.log("=" .repeat(50));
    
    console.log("\n📝 LOGIN CREDENTIALS:\n");
    console.log("ADMIN ACCOUNT:");
    console.log("  Email: admin@pharmacy.com");
    console.log("  Password: password123\n");
    
    console.log("CUSTOMER ACCOUNTS:");
    console.log("  Email: user@pharmacy.com / Password: password456");
    console.log("  OR");
    console.log("  Email: customer2@pharmacy.com / Password: password789");
    console.log("  OR");
    console.log("  Email: customer3@pharmacy.com / Password: password789\n");
    
    console.log("DRIVER LOGIN (for driver portal):");
    console.log("  Driver IDs: DRV001, DRV002, DRV003, DRV004");
    console.log("  Password: driver123\n");
    
    console.log("=" .repeat(50));
    console.log("✅ Ready to use! Start the server with: npm run dev");
    console.log("=" .repeat(50) + "\n");

    process.exit(0);
  } catch (error) {
    console.error("\n❌ Error seeding database:\n", error.message);
    process.exit(1);
  }
};

seedData();
