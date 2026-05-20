import Prescription from './../models/prescription.model.js';

const addPrescription = async (req, res) => {
    try {
        const { PrescriptionID, firstName, lastName, age, contactNo, medications, notes } = req.body;
        const newPrescription = new Prescription({
            PrescriptionID, firstName, lastName, age, contactNo, medications, notes
        });
        await newPrescription.save();
        res.status(200).json({ success: true, message: 'Prescription added successfully!', newPrescription });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
};

const getPrescription = async (req, res) => {
    try {
        const prescription = await Prescription.find();
        if (!prescription) return res.status(404).json({ success: false, message: 'Prescription not found!' });
        res.status(200).json({ success: true, prescription });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
};

const getPrescriptionById = async (req, res) => {
    try {
        const prescription = await Prescription.findById(req.params.id);
        if (!prescription) return res.status(404).json({ success: false, message: 'Prescription not found!' });
        res.status(200).json({ success: true, prescription });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
};

const updatePrescription = async (req, res) => {
    try {
        const updated = await Prescription.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updated) return res.status(404).json({ success: false, message: 'Prescription not found!' });
        res.status(200).json({ success: true, message: 'Prescription Updated Successfully!', updatePrescription: updated });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
};

const deletePrescription = async (req, res) => {
    try {
        const deleted = await Prescription.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ success: false, message: 'Prescription not found!' });
        res.status(200).json({ success: true, message: 'Prescription Deleted Successfully!', deletePrescription: deleted });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

const getUpdatePrescription = async (req, res) => {
    try {
        const prescription = await Prescription.findById(req.params.id);
        if (!prescription) return res.status(404).json({ success: false, message: 'Prescription not found!' });
        res.status(200).json({ success: true, prescription });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

export { addPrescription, getPrescriptionById, getPrescription, updatePrescription, deletePrescription, getUpdatePrescription };
