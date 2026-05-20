import mongoose from "mongoose"
import dotenv from 'dotenv'

dotenv.config()

const dbCon = async() => {
    try {
        await mongoose.connect("mongodb://localhost:27017/kmp-pharmacy");
        console.log('Connected to MongoDB');
    } catch (error) {
        console.log(error);
    }
}

export default dbCon