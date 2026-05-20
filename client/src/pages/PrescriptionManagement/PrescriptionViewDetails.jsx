import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import SideBar from '../../components/SideBar';

export default function PrescriptionViewDetails() {
    const { id } = useParams();
    const [p, setP] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:3000/api/prescription/get/${id}`)
            .then(r => setP(r.data.prescription))
            .catch(err => console.log(err));
    }, [id]);

    if (!p) return <div className='flex'><SideBar /><div className='p-10'>Loading...</div></div>;

    return (
        <div className='flex'>
            <SideBar />
            <div className='flex-1'>
                <div className='bg-paleblue justify-between flex px-10 py-8'>
                    <h1 className='text-4xl font-bold text-blue'>View Prescription Details</h1>
                </div>
                <div className='p-10 bg-paleblue m-10 rounded-3xl max-w-4xl border-2 border-light-blue'>
                    <div className='grid grid-cols-2 gap-4 mb-6'>
                        {[['Prescription ID', p.PrescriptionID], ['First Name', p.firstName], ['Last Name', p.lastName], ['Age', p.age], ['Contact No', p.contactNo], ['Status', p.status]].map(([label, val]) => (
                            <div key={label}>
                                <p className='font-semibold text-sm text-gray-500'>{label}</p>
                                <p className='font-medium'>{val || '—'}</p>
                            </div>
                        ))}
                    </div>

                    <div className='mb-6'>
                        <p className='font-semibold text-lg mb-2'>Medications</p>
                        {p.medications && p.medications.length > 0 ? (
                            <table className='w-full text-sm border-collapse'>
                                <thead>
                                    <tr className='bg-light-blue text-white'>
                                        {['Name', 'Dosage', 'Frequency', 'Duration', 'Units'].map(h => (
                                            <th key={h} className='p-2 text-left'>{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {p.medications.map((m, i) => (
                                        <tr key={i} className='border-b'>
                                            <td className='p-2'>{m.name}</td>
                                            <td className='p-2'>{m.dosage || '—'}</td>
                                            <td className='p-2'>{m.frequency || '—'}</td>
                                            <td className='p-2'>{m.duration || '—'}</td>
                                            <td className='p-2'>{m.units || '—'}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : <p className='text-gray-400'>No medications listed.</p>}
                    </div>

                    {p.notes && (
                        <div>
                            <p className='font-semibold text-sm text-gray-500'>Notes</p>
                            <p>{p.notes}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
