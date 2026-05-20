import React, { useState, useRef } from 'react';
import { extractPrescriptionFromImage } from '../../services/ai.api';

// Compress image to max 1024px, JPEG 85% — keeps base64 under ~300KB
function compressToBase64(file) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        const url = URL.createObjectURL(file);
        img.onload = () => {
            const MAX = 1024;
            let { width, height } = img;
            if (width > MAX || height > MAX) {
                const ratio = Math.min(MAX / width, MAX / height);
                width = Math.round(width * ratio);
                height = Math.round(height * ratio);
            }
            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            canvas.getContext('2d').drawImage(img, 0, 0, width, height);
            URL.revokeObjectURL(url);
            resolve(canvas.toDataURL('image/jpeg', 0.85));
        };
        img.onerror = reject;
        img.src = url;
    });
}

const AiBanner = () => (
    <div className="flex items-center gap-2 bg-amber-50 border border-amber-300 text-amber-800 text-xs px-3 py-2 rounded-lg">
        <span>⚠</span>
        <span>AI-assisted suggestion. Verification by pharmacist required before saving.</span>
    </div>
);

export default function PrescriptionUploader({ onPrefill }) {
    const [status, setStatus] = useState('idle'); // idle | compressing | extracting
    const [confidence, setConfidence] = useState(null);
    const [error, setError] = useState('');
    const fileRef = useRef();

    const handleFile = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        // Reset for re-use
        e.target.value = '';
        setError('');
        setConfidence(null);

        try {
            setStatus('compressing');
            const base64 = await compressToBase64(file);

            setStatus('extracting');
            const result = await extractPrescriptionFromImage(base64);

            setStatus('idle');
            if (result.success) {
                setConfidence(result.data.confidence);
                onPrefill(result.data);
            } else {
                setError('Extraction failed. Please fill in manually.');
            }
        } catch (err) {
            setStatus('idle');
            const msg = err.response?.data?.message || err.message || 'Unknown error';
            setError('Failed: ' + msg);
        }
    };

    const label = status === 'compressing' ? 'Compressing...'
                : status === 'extracting'  ? 'Reading prescription...'
                : 'Choose Image';

    return (
        <div className="border-2 border-dashed border-light-blue rounded-xl p-4 bg-blue-50 max-w-xl">
            <p className="font-semibold text-blue mb-2">Upload Prescription Image (AI Auto-fill)</p>
            <AiBanner />
            <div className="flex items-center gap-3 mt-3">
                <button
                    type="button"
                    onClick={() => fileRef.current.click()}
                    disabled={status !== 'idle'}
                    className="bg-light-blue text-white px-4 py-2 rounded-lg text-sm hover:bg-blue disabled:opacity-50"
                >
                    {label}
                </button>
                <input type="file" ref={fileRef} onChange={handleFile} accept="image/*" className="hidden" />
                {confidence !== null && (
                    <span className={`text-sm font-medium ${confidence >= 0.7 ? 'text-green-600' : 'text-amber-600'}`}>
                        Confidence: {Math.round(confidence * 100)}%
                        {confidence < 0.7 && ' — review carefully'}
                    </span>
                )}
            </div>
            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
            <p className="text-xs text-gray-400 mt-2">No storage used — image is processed directly and discarded.</p>
        </div>
    );
}
