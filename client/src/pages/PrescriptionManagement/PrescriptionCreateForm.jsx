import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import SideBar from '../../components/SideBar';
import PrescriptionUploader from '../../components/ai/PrescriptionUploader';
import DrugInteractionPanel from '../../components/ai/DrugInteractionPanel';

const emptyMed = () => ({ name: '', dosage: '', frequency: '', duration: '', units: '' });

export default function PrescriptionCreateForm() {
    const navigate = useNavigate();
    const [value, setValue] = useState({
        PrescriptionID: '',
        firstName: '',
        lastName: '',
        age: '',
        contactNo: '',
        notes: '',
    });
    const [medications, setMedications] = useState([emptyMed()]);

    const handleChange = (e) => {
        const { name, value: val } = e.target;
        if (name === 'PrescriptionID' && val && !val.startsWith('P')) {
            toast.error('Prescription ID must start with "P"', { duration: 4000 });
            return;
        }
        if (name === 'contactNo') {
            if (val && !/^\d+$/.test(val)) { toast.error('Contact number must contain only numeric characters', { duration: 4000 }); return; }
            if (val.length > 10) { toast.error('Contact number cannot exceed 10 digits', { duration: 4000 }); return; }
        }
        setValue(prev => ({ ...prev, [name]: val }));
    };

    const handleMedChange = (i, e) => {
        const { name, value: val } = e.target;
        setMedications(prev => prev.map((m, idx) => idx === i ? { ...m, [name]: val } : m));
    };

    const addMed = () => setMedications(prev => [...prev, emptyMed()]);
    const removeMed = (i) => setMedications(prev => prev.filter((_, idx) => idx !== i));

    // Called by PrescriptionUploader when OCR returns data
    const handleOCRPrefill = (data) => {
        if (data.patient) {
            setValue(prev => ({
                ...prev,
                firstName: data.patient.firstName || prev.firstName,
                lastName:  data.patient.lastName  || prev.lastName,
                age:       data.patient.age       || prev.age,
                contactNo: data.patient.contactNo || prev.contactNo,
            }));
        }
        if (data.medications && data.medications.length > 0) {
            setMedications(data.medications.map(m => ({
                name:      m.name      || '',
                dosage:    m.dosage    || '',
                frequency: m.frequency || '',
                duration:  m.duration  || '',
                units:     m.units     || '',
            })));
        }
        if (data.notes) setValue(prev => ({ ...prev, notes: data.notes }));
        toast.success('Prescription pre-filled from image. Please review before saving.');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = { ...value, medications };
            const res = await axios.post('http://localhost:3000/api/prescription/create', payload);
            if (res.data.success) {
                toast.success(res.data.message, { duration: 4000 });
                setTimeout(() => navigate('/Prescription-management'));
            }
        } catch (error) {
            console.log(error);
            toast.error('Failed to create prescription');
        }
    };

    return (
        <div className='flex'>
            <SideBar />
            <div className='flex-1'>
                <div className='bg-paleblue justify-between flex px-10 py-8'>
                    <h1 className='text-4xl font-bold text-blue'>Add New Prescription Form</h1>
                </div>

                {/* AI Uploader */}
                <div className='px-10 pt-6'>
                    <PrescriptionUploader onPrefill={handleOCRPrefill} />
                </div>

                <div className='p-10 bg-paleblue m-10 rounded-3xl max-w-5xl border-2 border-light-blue'>
                    <form onSubmit={handleSubmit} className='flex flex-col gap-6'>

                        {/* Patient fields */}
                        <div className='grid grid-cols-2 gap-6'>
                            <div className='flex flex-col gap-1'>
                                <label className='font-semibold'>Prescription ID</label>
                                <input type="text" name="PrescriptionID" placeholder='P001' value={value.PrescriptionID} onChange={handleChange} className='border-2 border-gray outline-none rounded-md p-2' required />
                            </div>
                            <div className='flex flex-col gap-1'>
                                <label className='font-semibold'>Age</label>
                                <input type="number" name="age" placeholder='Age' value={value.age} onChange={handleChange} className='border-2 border-gray outline-none rounded-md p-2' required />
                            </div>
                            <div className='flex flex-col gap-1'>
                                <label className='font-semibold'>First Name</label>
                                <input type="text" name="firstName" placeholder='First Name' value={value.firstName} onChange={handleChange} className='border-2 border-gray outline-none rounded-md p-2' required />
                            </div>
                            <div className='flex flex-col gap-1'>
                                <label className='font-semibold'>Last Name</label>
                                <input type="text" name="lastName" placeholder='Last Name' value={value.lastName} onChange={handleChange} className='border-2 border-gray outline-none rounded-md p-2' required />
                            </div>
                            <div className='flex flex-col gap-1 col-span-2'>
                                <label className='font-semibold'>Contact Number</label>
                                <input type="text" name="contactNo" placeholder='03001234567' value={value.contactNo} onChange={handleChange} className='border-2 border-gray outline-none rounded-md p-2' required />
                            </div>
                        </div>

                        {/* Medications */}
                        <div>
                            <div className='flex items-center justify-between mb-2'>
                                <label className='font-semibold text-lg'>Medications</label>
                                <button type="button" onClick={addMed} className='text-sm bg-light-blue text-white px-3 py-1 rounded-lg'>+ Add Medication</button>
                            </div>
                            {medications.map((med, i) => (
                                <div key={i} className='grid grid-cols-5 gap-2 mb-3 p-3 border border-gray rounded-lg bg-white'>
                                    <input type="text" name="name" placeholder='Name *' value={med.name} onChange={e => handleMedChange(i, e)} className='border rounded p-1 col-span-2' required />
                                    <input type="text" name="dosage" placeholder='Dosage' value={med.dosage} onChange={e => handleMedChange(i, e)} className='border rounded p-1' />
                                    <input type="text" name="frequency" placeholder='Frequency' value={med.frequency} onChange={e => handleMedChange(i, e)} className='border rounded p-1' />
                                    <div className='flex gap-1'>
                                        <input type="text" name="duration" placeholder='Duration' value={med.duration} onChange={e => handleMedChange(i, e)} className='border rounded p-1 flex-1' />
                                        {medications.length > 1 && (
                                            <button type="button" onClick={() => removeMed(i)} className='text-red-500 font-bold px-1'>×</button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Drug Interaction Panel — shows when 2+ meds */}
                        <DrugInteractionPanel medications={medications} />

                        <div className='flex flex-col gap-1'>
                            <label className='font-semibold'>Notes</label>
                            <textarea name="notes" placeholder='Notes' value={value.notes} onChange={handleChange} className='border-2 border-gray outline-none rounded-md p-2' rows={3} />
                        </div>

                        <input type="submit" value="Save Prescription" className='bg-light-blue hover:bg-blue font-semibold text-white p-3 rounded-lg cursor-pointer' />
                    </form>
                </div>
            </div>
        </div>
    );
}
