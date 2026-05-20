import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useNavigate, useParams } from 'react-router-dom';
import SideBar from '../../components/SideBar';

const emptyMed = () => ({ name: '', dosage: '', frequency: '', duration: '', units: '' });

export default function PrescriptionUpdateForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [prescriptionData, setPrescriptionData] = useState({
        PrescriptionID: '', firstName: '', lastName: '', age: '', contactNo: '', notes: '',
    });
    const [medications, setMedications] = useState([emptyMed()]);

    useEffect(() => {
        axios.get(`http://localhost:3000/api/prescription/get/${id}`)
            .then(result => {
                const p = result.data.prescription;
                setPrescriptionData({ PrescriptionID: p.PrescriptionID, firstName: p.firstName, lastName: p.lastName, age: p.age, contactNo: p.contactNo, notes: p.notes || '' });
                setMedications(p.medications && p.medications.length ? p.medications : [emptyMed()]);
            })
            .catch(err => console.log(err));
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setPrescriptionData(prev => ({ ...prev, [name]: value }));
    };

    const handleMedChange = (i, e) => {
        const { name, value } = e.target;
        setMedications(prev => prev.map((m, idx) => idx === i ? { ...m, [name]: value } : m));
    };

    const addMed = () => setMedications(prev => [...prev, emptyMed()]);
    const removeMed = (i) => setMedications(prev => prev.filter((_, idx) => idx !== i));

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.put(`http://localhost:3000/api/prescription/update/${id}`, { ...prescriptionData, medications })
            .then(() => {
                toast.success('Prescription updated successfully!');
                setTimeout(() => navigate('/prescription-management'));
            })
            .catch(err => {
                toast.error('Prescription update failed!');
                console.error(err);
            });
    };

    return (
        <div className='flex'>
            <SideBar />
            <div className='flex-1'>
                <div className='bg-paleblue justify-between flex px-10 py-8'>
                    <h1 className='text-4xl font-bold text-blue'>Update Prescription Form</h1>
                </div>
                <div className='p-10 bg-paleblue m-10 rounded-3xl max-w-5xl border-2 border-light-blue'>
                    <form onSubmit={handleSubmit} className='flex flex-col gap-6'>
                        <div className='grid grid-cols-2 gap-6'>
                            <div className='flex flex-col gap-1'>
                                <label className='font-semibold'>Prescription ID</label>
                                <input type="text" name="PrescriptionID" value={prescriptionData.PrescriptionID} onChange={handleChange} className='border-2 border-gray outline-none rounded-md p-2 bg-gray-100' readOnly />
                            </div>
                            <div className='flex flex-col gap-1'>
                                <label className='font-semibold'>Age</label>
                                <input type="number" name="age" value={prescriptionData.age} onChange={handleChange} className='border-2 border-gray outline-none rounded-md p-2' />
                            </div>
                            <div className='flex flex-col gap-1'>
                                <label className='font-semibold'>First Name</label>
                                <input type="text" name="firstName" value={prescriptionData.firstName} onChange={handleChange} className='border-2 border-gray outline-none rounded-md p-2' />
                            </div>
                            <div className='flex flex-col gap-1'>
                                <label className='font-semibold'>Last Name</label>
                                <input type="text" name="lastName" value={prescriptionData.lastName} onChange={handleChange} className='border-2 border-gray outline-none rounded-md p-2' />
                            </div>
                            <div className='flex flex-col gap-1 col-span-2'>
                                <label className='font-semibold'>Contact Number</label>
                                <input type="text" name="contactNo" value={prescriptionData.contactNo} onChange={handleChange} className='border-2 border-gray outline-none rounded-md p-2' />
                            </div>
                        </div>

                        <div>
                            <div className='flex items-center justify-between mb-2'>
                                <label className='font-semibold text-lg'>Medications</label>
                                <button type="button" onClick={addMed} className='text-sm bg-light-blue text-white px-3 py-1 rounded-lg'>+ Add</button>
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

                        <div className='flex flex-col gap-1'>
                            <label className='font-semibold'>Notes</label>
                            <textarea name="notes" value={prescriptionData.notes} onChange={handleChange} className='border-2 border-gray outline-none rounded-md p-2' rows={3} />
                        </div>

                        <input type="submit" value="Update Prescription" className='bg-light-blue hover:bg-blue font-semibold text-white p-3 rounded-lg cursor-pointer' />
                    </form>
                </div>
            </div>
        </div>
    );
}
