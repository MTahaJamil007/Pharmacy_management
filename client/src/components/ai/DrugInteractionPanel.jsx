import React, { useEffect, useState } from 'react';
import { checkDrugInteractions } from '../../services/ai.api';

const SEVERITY_STYLES = {
    danger:  'bg-red-50 border-red-400 text-red-800',
    warning: 'bg-amber-50 border-amber-400 text-amber-800',
    info:    'bg-blue-50 border-blue-300 text-blue-800',
};

const SEVERITY_ICON = { danger: '🔴', warning: '🟡', info: 'ℹ️' };

export default function DrugInteractionPanel({ medications }) {
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const names = medications.map(m => m.name).filter(Boolean);

    useEffect(() => {
        if (names.length < 2) { setResult(null); return; }
        let cancelled = false;
        const run = async () => {
            setLoading(true); setError('');
            try {
                const res = await checkDrugInteractions(medications);
                if (!cancelled) setResult(res);
            } catch (e) {
                if (!cancelled) setError(e.response?.data?.message || 'Interaction check failed');
            } finally {
                if (!cancelled) setLoading(false);
            }
        };
        const debounce = setTimeout(run, 800);
        return () => { cancelled = true; clearTimeout(debounce); };
    }, [names.join(',')]);

    if (names.length < 2) return null;

    return (
        <div className="border rounded-xl p-4 bg-gray-50 mt-4">
            <div className="flex items-center gap-2 mb-2">
                <span className="font-semibold text-sm">Drug Interaction Check</span>
                {result?.cached && <span className="text-xs text-gray-400">(cached)</span>}
            </div>

            {/* AI Disclaimer */}
            <div className="flex items-center gap-2 bg-amber-50 border border-amber-300 text-amber-800 text-xs px-3 py-2 rounded-lg mb-3">
                <span>⚠</span>
                <span>AI-assisted suggestion. Verification by pharmacist required. Source: OpenFDA.</span>
            </div>

            {loading && <p className="text-sm text-gray-500 animate-pulse">Checking interactions via OpenFDA...</p>}
            {error && <p className="text-sm text-red-500">{error}</p>}

            {result?.interactions?.map((item, i) => (
                <div key={i} className={`border rounded-lg p-3 mb-2 text-sm ${SEVERITY_STYLES[item.severity] || SEVERITY_STYLES.info}`}>
                    <div className="flex items-center gap-1 font-semibold mb-1">
                        <span>{SEVERITY_ICON[item.severity]}</span>
                        <span>{item.pair}</span>
                    </div>
                    <p>{item.summary}</p>
                </div>
            ))}

            {result && !loading && (
                <p className="text-xs text-gray-400 mt-2">Source: OpenFDA drug labels. Always confirm with a licensed pharmacist.</p>
            )}
        </div>
    );
}
