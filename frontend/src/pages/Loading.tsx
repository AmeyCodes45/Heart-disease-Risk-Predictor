import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '../components/shared/PageTransition';
import { heartbeat } from '../lib/animations';
import { usePatient } from '../context/PatientContext';

const processingMessages = [
    'Analyzing cardiovascular patterns...',
    'Calculating personalized risk...',
    'Generating explainable insights...',
    'Processing vital signs data...',
    'Evaluating lifestyle factors...',
];

const healthTips = [
    { icon: '🫀', title: 'Stay Active', body: 'Just 30 min of moderate exercise daily cuts heart disease risk by up to 35%.' },
    { icon: '🥗', title: 'Eat Smart', body: 'A Mediterranean-style diet rich in fibre and healthy fats protects your arteries.' },
    { icon: '💧', title: 'Stay Hydrated', body: 'Drinking 8 glasses of water a day keeps your blood volume and pressure in check.' },
    { icon: '😴', title: 'Sleep Well', body: '7–9 hours of quality sleep lets your heart rate drop and recover overnight.' },
    { icon: '🧘', title: 'Manage Stress', body: 'Chronic stress raises cortisol, which can spike blood pressure over time.' },
    { icon: '🚭', title: 'Quit Smoking', body: 'Within 1 year of quitting, your risk of coronary disease drops by 50%.' },
];

const CHOLESTEROL_MAP: Record<string, number> = { normal: 1, above_normal: 2, high: 3 };
const GLUCOSE_MAP: Record<string, number> = { normal: 1, above_normal: 2, high: 3 };

const API_BASE = import.meta.env.VITE_API_BASE_URL as string;

/** Minimum time (ms) the loading screen stays visible */
const MIN_LOADING_MS = 6000;

const Loading: React.FC = () => {
    const navigate = useNavigate();
    const { patientInfo, assessmentData, setPredictionResult } = usePatient();

    const [currentTip, setCurrentTip] = useState(0);
    const [currentMessage, setCurrentMessage] = useState(0);
    const [progress, setProgress] = useState(0);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    const hasFetched = useRef(false);
    const patientInfoRef = useRef(patientInfo);
    const assessmentDataRef = useRef(assessmentData);
    const navigateRef = useRef(navigate);
    const setPredictionResultRef = useRef(setPredictionResult);

    useEffect(() => { patientInfoRef.current = patientInfo; }, [patientInfo]);
    useEffect(() => { assessmentDataRef.current = assessmentData; }, [assessmentData]);

    // ── Effect 1: visual timers (cycling messages, tips, progress bar) ───────
    // Kept SEPARATE from the fetch guard so React Strict Mode's double-mount
    // doesn't skip these via hasFetched.current.
    useEffect(() => {
        const tipTimer = setInterval(
            () => setCurrentTip((p) => (p + 1) % healthTips.length),
            3000,
        );
        const msgTimer = setInterval(
            () => setCurrentMessage((p) => (p + 1) % processingMessages.length),
            2000,
        );
        const progressTimer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 90) { clearInterval(progressTimer); return 90; }
                return prev + 1;
            });
        }, 70);

        return () => {
            clearInterval(tipTimer);
            clearInterval(msgTimer);
            clearInterval(progressTimer);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // ── Effect 2: API prediction fetch (guarded against double-fire) ─────────
    // eslint-disable-next-line react-hooks/exhaustive-deps
    useEffect(() => {
        if (hasFetched.current) return;
        hasFetched.current = true;

        const runPrediction = async () => {
            const pInfo = patientInfoRef.current;
            const aData = assessmentDataRef.current;
            const nav = navigateRef.current;
            const setResult = setPredictionResultRef.current;

            const requestBody = {
                fullName: pInfo?.fullName ?? '',
                phone: pInfo?.phoneNumber ?? '',
                location: { city: pInfo?.location ?? '', state: '', country: '' },
                personal: { age: aData.age, sex: aData.gender === 'male' ? 1 : 0 },
                bodyMetrics: {
                    weight: aData.weight, height: aData.height, waistCircumference: 0,
                },
                vitals: {
                    systolicBP: aData.systolicBP, diastolicBP: aData.diastolicBP, heartRate: 0,
                },
                medicalIndicators: {
                    cholesterol: CHOLESTEROL_MAP[aData.cholesterol],
                    glucose: GLUCOSE_MAP[aData.glucose],
                    chestPainType: 0, restingEcg: 0, stSlope: 0,
                    oldpeak: 0, exerciseAngina: 0, numberOfMajorVessels: 0,
                    thalassemia: 0, maxHeartRateAchieved: 0, fastingBloodSugar: 0,
                },
                lifestyle: {
                    smokingStatus: aData.smoking ? 1 : 0,
                    physicalActivityLevel: aData.physicalActivity ? 1 : 0,
                    alcoholConsumption: aData.alcohol ? 1 : 0,
                    stressLevel: 0, sleepHours: 0, dietQuality: 0,
                },
            };

            try {
                const [response] = await Promise.all([
                    fetch(`${API_BASE}/api/predict`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'X-User-ID': pInfo?.userId ?? '',
                        },
                        body: JSON.stringify(requestBody),
                    }),
                    new Promise<void>((resolve) => setTimeout(resolve, MIN_LOADING_MS)),
                ]);

                if (!response.ok) {
                    const errBody = await response.json().catch(() => ({}));
                    throw new Error(
                        (errBody as { error?: string }).error ?? `HTTP ${response.status}`,
                    );
                }

                const data = await response.json();

                setResult({
                    risk_probability: Math.round(data.riskProbability * 100),
                    risk_level: (data.riskLevel as string).toLowerCase() as 'low' | 'moderate' | 'high',
                    shap_plot_base64: data.shapPlotBase64 ?? '',
                });

                // Smoothly tick 90 → 100 then navigate
                const finishTimer = setInterval(() => {
                    setProgress((prev) => {
                        const next = prev + 2;
                        if (next >= 100) {
                            clearInterval(finishTimer);
                            setTimeout(() => nav('/result'), 300);
                            return 100;
                        }
                        return next;
                    });
                }, 60);

            } catch (err) {
                setErrorMsg(
                    err instanceof Error ? err.message : 'Prediction failed. Please try again.',
                );
            }
        };

        runPrediction();
    }, []);

    /* ── Error screen ─────────────────────────────────────────────────── */
    if (errorMsg) {
        return (
            <PageTransition>
                <div className="min-h-screen flex flex-col items-center justify-center px-6">
                    <div className="max-w-md w-full text-center space-y-6 p-8 bg-white rounded-3xl shadow-lg">
                        <p className="text-2xl font-semibold text-red-500">Analysis Failed</p>
                        <p className="text-gray-600">{errorMsg}</p>
                        <button
                            onClick={() => navigate('/assessment')}
                            className="w-full py-3 bg-gradient-to-r from-medical-blue-500 to-medical-lavender-500 text-white rounded-full font-semibold"
                        >
                            Try Again
                        </button>
                    </div>
                </div>
            </PageTransition>
        );
    }

    /* ── Loading screen ───────────────────────────────────────────────── */
    return (
        <PageTransition>
            <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-gradient-to-br from-medical-blue-50 via-white to-medical-lavender-50">
                <div className="max-w-2xl w-full space-y-10">

                    {/* Pulse heart */}
                    <motion.div variants={heartbeat} animate="animate" className="flex items-center justify-center">
                        <div className="relative w-24 h-24">
                            <div className="absolute inset-0 bg-gradient-to-r from-medical-blue-400 to-medical-lavender-400 rounded-full opacity-30 blur-lg" />
                            <div className="absolute inset-0 bg-gradient-to-r from-medical-blue-500 to-medical-lavender-500 rounded-full flex items-center justify-center">
                                <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                                </svg>
                            </div>
                        </div>
                    </motion.div>

                    {/* Progress bar + sliding messages */}
                    <div className="space-y-3">
                        {/* Bar row */}
                        <div className="flex items-center gap-3">
                            <div className="flex-1 bg-white bg-opacity-60 rounded-full h-3 overflow-hidden shadow-soft">
                                <motion.div
                                    className="h-full bg-gradient-to-r from-medical-blue-500 to-medical-lavender-500 rounded-full"
                                    initial={{ width: '0%' }}
                                    animate={{ width: `${progress}%` }}
                                    transition={{ duration: 0.6, ease: 'easeOut' }}
                                />
                            </div>
                            <span className="text-sm font-semibold text-gray-500 w-12 text-right tabular-nums">
                                {Math.round(progress)}%
                            </span>
                        </div>

                        {/* Sliding message below bar — key change triggers slide-in animation */}
                        <div className="relative h-7 overflow-hidden">
                            <AnimatePresence mode="wait">
                                <motion.p
                                    key={currentMessage}
                                    initial={{ opacity: 0, x: 60 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -60 }}
                                    transition={{ duration: 0.35, ease: 'easeInOut' }}
                                    className="absolute inset-0 flex items-center justify-center text-sm font-medium text-gray-500"
                                >
                                    {processingMessages[currentMessage]}
                                </motion.p>
                            </AnimatePresence>
                        </div>

                        {/* Dot pagination */}
                        <div className="flex items-center justify-center gap-1.5">
                            {processingMessages.map((_, i) => (
                                <motion.div
                                    key={i}
                                    animate={{
                                        width: i === currentMessage ? 20 : 6,
                                        opacity: i === currentMessage ? 1 : 0.3,
                                    }}
                                    transition={{ duration: 0.3 }}
                                    className="h-1.5 rounded-full bg-medical-blue-400"
                                />
                            ))}
                        </div>
                    </div>

                    {/* Cycling health tip cards */}
                    <div className="flex items-center justify-center overflow-hidden rounded-3xl">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentTip}
                                initial={{ opacity: 0, x: 60 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -60 }}
                                transition={{ duration: 0.4, ease: 'easeInOut' }}
                                className="w-full max-w-md bg-white bg-opacity-80 backdrop-blur-sm rounded-3xl shadow-soft border border-white border-opacity-60 px-8 py-6 flex items-start gap-5"
                            >
                                <span className="text-4xl leading-none mt-1" role="img" aria-label={healthTips[currentTip].title}>
                                    {healthTips[currentTip].icon}
                                </span>
                                <div>
                                    <p className="font-semibold text-gray-800 text-lg mb-1">
                                        {healthTips[currentTip].title}
                                    </p>
                                    <p className="text-gray-500 text-sm leading-relaxed">
                                        {healthTips[currentTip].body}
                                    </p>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                </div>
            </div>
        </PageTransition>
    );
};

export default Loading;
