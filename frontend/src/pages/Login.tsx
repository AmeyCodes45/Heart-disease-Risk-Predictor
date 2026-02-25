import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageTransition from '../components/shared/PageTransition';
import FloatingShapes from '../components/visual/FloatingShapes';
import GlassCard from '../components/cards/GlassCard';
import FloatingLabelInput from '../components/inputs/FloatingLabelInput';
import CityDropdown from '../components/inputs/CityDropdown';
import { scaleIn } from '../lib/animations';
import { usePatient } from '../context/PatientContext';

const API_BASE = import.meta.env.VITE_API_BASE_URL as string;

const CITIES = [
    { value: 'amravati', label: 'Amravati' },
    { value: 'kolhapur', label: 'Kolhapur' },
    { value: 'mumbai', label: 'Mumbai' },
    { value: 'nagpur', label: 'Nagpur' },
    { value: 'navi_mumbai', label: 'Navi Mumbai' },
    { value: 'pune', label: 'Pune' },
    { value: 'solapur', label: 'Solapur' },
];

const Login: React.FC = () => {
    const navigate = useNavigate();
    const { setPatientInfo } = usePatient();

    const [fullName, setFullName] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [location, setLocation] = useState('');
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    const handleContinue = async () => {
        if (!fullName || !phoneNumber || !location) return;
        setLoading(true);
        setErrorMsg('');
        try {
            const response = await fetch(`${API_BASE}/api/users`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fullName, phoneNumber, location }),
            });
            if (!response.ok) throw new Error('Failed to save details');
            const data = await response.json();
            setPatientInfo({ userId: data.userId, fullName, phoneNumber, location });
            navigate('/assessment');
        } catch {
            setErrorMsg('Failed to save your details. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const isValid = fullName && phoneNumber && location;

    return (
        <PageTransition>
            <div className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
                <FloatingShapes />

                <motion.div
                    variants={scaleIn}
                    initial="initial"
                    animate="animate"
                    className="relative z-10 w-full max-w-md"
                >
                    <GlassCard strong className="p-8 md:p-10">
                        <div className="space-y-6">
                            <div className="text-center space-y-2">
                                <h2 className="text-3xl font-bold text-gradient">Welcome</h2>
                                <p className="text-gray-500 text-sm">Please enter your details to begin</p>
                            </div>

                            <div className="space-y-4">
                                <FloatingLabelInput
                                    label="Full Name"
                                    value={fullName}
                                    onChange={setFullName}
                                />

                                <FloatingLabelInput
                                    label="Phone Number"
                                    type="tel"
                                    value={phoneNumber}
                                    onChange={setPhoneNumber}
                                />

                                <CityDropdown
                                    value={location}
                                    onChange={setLocation}
                                    options={CITIES}
                                    placeholder="City"
                                />

                            </div>

                            {errorMsg && (
                                <p className="text-sm text-red-500 text-center">{errorMsg}</p>
                            )}

                            <motion.button
                                onClick={handleContinue}
                                disabled={!isValid || loading}
                                className={`w-full py-4 rounded-full font-semibold text-white transition-all duration-300 ${isValid && !loading
                                    ? 'bg-gradient-to-r from-medical-blue-500 to-medical-lavender-500 shadow-glass hover:shadow-glow'
                                    : 'bg-gray-300 cursor-not-allowed'
                                    }`}
                                whileHover={isValid && !loading ? { scale: 1.02, y: -2 } : {}}
                                whileTap={isValid && !loading ? { scale: 0.98 } : {}}
                            >
                                {loading ? 'Saving...' : 'Continue'}
                            </motion.button>
                        </div>
                    </GlassCard>
                </motion.div>
            </div>
        </PageTransition>
    );
};

export default Login;
