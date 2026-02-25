import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageTransition from '../components/shared/PageTransition';
import FloatingShapes from '../components/visual/FloatingShapes';
import GlassCard from '../components/cards/GlassCard';
import RiskMeter from '../components/visual/RiskMeter';
import DoctorCard from '../components/cards/DoctorCard';
import { staggerContainer, staggerItem, fadeIn } from '../lib/animations';
import { usePatient } from '../context/PatientContext';
import type { Doctor } from '../types/index';

const API_BASE = import.meta.env.VITE_API_BASE_URL as string;

const healthTips = [
    'Maintain a balanced diet rich in fruits and vegetables',
    'Exercise for at least 30 minutes daily',
    'Monitor your blood pressure regularly',
    'Reduce sodium intake in your diet',
    'Get adequate sleep (7-9 hours)',
    'Manage stress through meditation or yoga',
];

const Result: React.FC = () => {
    const navigate = useNavigate();
    const { predictionResult, patientInfo, resetAssessment } = usePatient();
    const [doctors, setDoctors] = useState<Doctor[]>([]);
    const [doctorsLoading, setDoctorsLoading] = useState(false);

    const risk_probability = predictionResult?.risk_probability ?? 0;
    const risk_level = predictionResult?.risk_level ?? 'low';
    const shap_plot_base64 = predictionResult?.shap_plot_base64 ?? '';
    const isHighRisk = risk_probability > 50;
    const isLowRisk = risk_level === 'low';

    useEffect(() => {
        if (!predictionResult) {
            navigate('/');
        }
    }, [predictionResult, navigate]);

    useEffect(() => {
        if (!isHighRisk || !patientInfo?.location) return;
        setDoctorsLoading(true);
        const city = patientInfo.location.trim().toLowerCase().replace(/\s+/g, '_');
        const url = `${API_BASE}/api/doctors/${encodeURIComponent(city)}`;
        console.log('[Doctors] Fetching from:', url);
        fetch(url)
            .then(async (res) => {
                if (!res.ok) {
                    const text = await res.text();
                    console.error('[Doctors] HTTP error', res.status, text);
                    return [];
                }
                return res.json();
            })
            .then((data: Record<string, unknown>[]) => {
                console.log('[Doctors] Response:', data);
                if (!Array.isArray(data)) { setDoctors([]); return; }
                const mapped: Doctor[] = data.map((d) => {
                    const strVals = Object.values(d).filter((v): v is string => typeof v === 'string' && v.trim() !== '');
                    return {
                        name: String(d.name ?? d.doctor_name ?? d.doctorName ?? d.Name ?? strVals[0] ?? ''),
                        specialization: String(d.degree ?? d.specialization ?? d.specialty ?? d.Specialization ?? d.speciality ?? d.field ?? strVals[1] ?? ''),
                        location: String(d.location ?? d.address ?? d.clinic ?? d.hospital ?? d.Location ?? d.area ?? strVals[2] ?? ''),
                        contactNumber: String(d.mobile ?? d.contactNumber ?? d.phone ?? d.contact ?? d.phone_number ?? d.Contact ?? strVals[3] ?? ''),
                    };
                });
                setDoctors(mapped);
            })
            .catch((err) => { console.error('[Doctors] Fetch failed:', err); setDoctors([]); })
            .finally(() => setDoctorsLoading(false));
    }, [isHighRisk, patientInfo?.location]);

    const handleRecalculate = () => {
        resetAssessment();
        navigate('/assessment');
    };

    if (!predictionResult) {
        return null;
    }

    return (
        <PageTransition>
            <div className="relative min-h-screen py-12 px-6 overflow-hidden">
                <FloatingShapes />

                <div className="relative z-10 max-w-4xl mx-auto space-y-10">
                    <motion.div
                        variants={fadeIn}
                        initial="initial"
                        animate="animate"
                        className="text-center"
                    >
                        <h1 className="text-4xl font-bold text-gradient mb-2">Your Risk Assessment</h1>
                        <p className="text-gray-600">Based on your health metrics</p>
                    </motion.div>

                    <motion.div
                        variants={fadeIn}
                        initial="initial"
                        animate="animate"
                        transition={{ delay: 0.2 }}
                        className="flex justify-center"
                    >
                        <RiskMeter riskProbability={risk_probability} riskLevel={risk_level} />
                    </motion.div>

                    <motion.div
                        variants={staggerContainer}
                        initial="initial"
                        animate="animate"
                        className="space-y-8"
                    >
                        {shap_plot_base64 && (
                            <motion.div variants={staggerItem}>
                                <GlassCard className="p-8">
                                    <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                                        SHAP Feature Explanation
                                    </h2>
                                    <div
                                        className="rounded-xl overflow-hidden bg-white border border-gray-100"
                                        style={{ width: '100%' }}
                                    >
                                        <img
                                            src={`data:image/png;base64,${shap_plot_base64}`}
                                            alt="SHAP Force Plot"
                                            style={{
                                                width: '100%',
                                                height: 'auto',
                                                display: 'block',
                                            }}
                                        />
                                    </div>
                                </GlassCard>
                            </motion.div>
                        )}

                        {isHighRisk && (
                            <motion.div variants={staggerItem}>
                                <GlassCard className="p-8 bg-gradient-to-br from-medical-red-50 to-white border-2 border-medical-red-200">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-medical-red-400 to-medical-red-500 flex items-center justify-center text-white text-lg">
                                            ⚕
                                        </div>
                                        <div>
                                            <h2 className="text-2xl font-semibold text-gray-800">
                                                Nearby Cardiologists
                                            </h2>
                                            <p className="text-sm text-gray-500">
                                                Based on your location: <span className="font-medium capitalize">{patientInfo?.location}</span>
                                            </p>
                                        </div>
                                    </div>

                                    {doctorsLoading ? (
                                        <div className="flex justify-center py-8">
                                            <div className="w-8 h-8 border-4 border-medical-red-300 border-t-medical-red-500 rounded-full animate-spin" />
                                        </div>
                                    ) : doctors.length > 0 ? (
                                        <div className="space-y-4">
                                            {doctors.map((doctor, index) => (
                                                <DoctorCard key={index} doctor={doctor} delay={index * 0.1} />
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-gray-500 text-center py-6">
                                            No cardiologists found for <span className="font-medium capitalize">{patientInfo?.location}</span>. Please consult your local hospital.
                                        </p>
                                    )}
                                </GlassCard>
                            </motion.div>
                        )}

                        {isLowRisk && (
                            <motion.div variants={staggerItem}>
                                <GlassCard className="p-8 bg-gradient-to-br from-medical-green-50 to-white border-2 border-medical-green-200">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-full bg-medical-green-500 flex items-center justify-center text-2xl">
                                            ✓
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-xl font-semibold text-medical-green-700 mb-3">
                                                Great News! Low Risk Detected
                                            </h3>
                                            <p className="text-gray-700 mb-4">
                                                Your cardiovascular health indicators are within healthy ranges. Keep up the good work!
                                            </p>
                                            <div className="space-y-2">
                                                <p className="font-medium text-gray-800">Heart Health Tips:</p>
                                                <ul className="space-y-2">
                                                    {healthTips.slice(0, 3).map((tip, index) => (
                                                        <motion.li
                                                            key={index}
                                                            initial={{ opacity: 0, x: -10 }}
                                                            animate={{ opacity: 1, x: 0 }}
                                                            transition={{ delay: 0.5 + index * 0.1 }}
                                                            className="flex items-center gap-2 text-gray-600"
                                                        >
                                                            <span className="text-medical-green-500">●</span>
                                                            {tip}
                                                        </motion.li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </GlassCard>
                            </motion.div>
                        )}

                        <motion.button
                            variants={staggerItem}
                            onClick={handleRecalculate}
                            className="w-full py-5 bg-gradient-to-r from-medical-blue-500 to-medical-lavender-500 text-white text-lg font-semibold rounded-full shadow-glass hover:shadow-glow transition-all duration-300"
                            whileHover={{ scale: 1.02, y: -5 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Recalculate Assessment
                        </motion.button>
                    </motion.div>
                </div>
            </div>
        </PageTransition>
    );
};

export default Result;
