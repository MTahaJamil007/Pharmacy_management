import mongoose from "mongoose";

const MedicationSchema = new mongoose.Schema({
    name:      { type: String, required: true },
    dosage:    { type: String },
    frequency: { type: String },
    duration:  { type: String },
    units:     { type: Number },
}, { _id: false });

const PrescriptionSchema = new mongoose.Schema({
    PrescriptionID: { type: String, required: true, unique: true },
    firstName:      { type: String, required: true },
    lastName:       { type: String, required: true },
    age:            { type: Number, required: true },
    contactNo:      { type: Number, required: true },
    medications:    { type: [MedicationSchema], required: true, default: [] },
    status:         { type: String },
    notes:          { type: String },
}, { timestamps: true });

const Prescription = mongoose.model('Prescription', PrescriptionSchema);

export default Prescription;
