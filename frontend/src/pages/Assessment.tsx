import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageTransition from '../components/shared/PageTransition';
import FloatingShapes from '../components/visual/FloatingShapes';
import GlassCard from '../components/cards/GlassCard';
import ModernSlider from '../components/inputs/ModernSlider';
import SegmentedControl from '../components/inputs/SegmentedControl';
import PillSelector from '../components/inputs/PillSelector';
import ToggleSwitch from '../components/inputs/ToggleSwitch';
import ProgressIndicator from '../components/visual/ProgressIndicator';
import { staggerContainer, staggerItem } from '../lib/animations';
import { usePatient } from '../context/PatientContext';

const Assessment: React.FC = () => {
    const navigate = useNavigate();
    const { patientInfo, assessmentData, updateAssessmentField } = usePatient();

    const handleAnalyze = () => {
        navigate('/loading');
    };

    const cholesterolOptions = [
        { value: 'normal', label: 'Normal' },
        { value: 'above_normal', label: 'Above Normal' },
        { value: 'high', label: 'High' },
    ];

    const glucoseOptions = [
        { value: 'normal', label: 'Normal' },
        { value: 'above_normal', label: 'Above Normal' },
        { value: 'high', label: 'High' },
    ];

    return (
        <PageTransition>
            <div className="relative min-h-screen py-12 px-6 overflow-hidden">
                <FloatingShapes />

                <div className="relative z-10 max-w-4xl mx-auto space-y-8">
                    <div className="text-center space-y-3">
                        <h1 className="text-4xl font-bold text-gradient">
                            Hello, {patientInfo?.fullName || 'Guest'}
                        </h1>
                        <p className="text-lg text-gray-600">Let's assess your heart health</p>
                        <div className="max-w-md mx-auto mt-4">
                            <ProgressIndicator currentStep={5} totalSteps={5} />
                        </div>
                    </div>

                    <motion.div
                        variants={staggerContainer}
                        initial="initial"
                        animate="animate"
                        className="space-y-6"
                    >
                        <motion.div variants={staggerItem}>
                            <GlassCard className="p-8">
                                <h3 className="text-xl font-semibold text-gray-800 mb-6">Personal Information</h3>
                                <div className="space-y-6">
                                    <ModernSlider
                                        label="Age"
                                        value={assessmentData.age}
                                        onChange={(value) => updateAssessmentField('age', value)}
                                        min={18}
                                        max={100}
                                        unit=" years"
                                    />
                                    <div>
                                        <span className="text-sm font-medium text-gray-700 block mb-3">Gender</span>
                                        <SegmentedControl
                                            options={['male', 'female']}
                                            value={assessmentData.gender}
                                            onChange={(value) => updateAssessmentField('gender', value as 'male' | 'female')}
                                        />
                                    </div>
                                </div>
                            </GlassCard>
                        </motion.div>

                        <motion.div variants={staggerItem}>
                            <GlassCard className="p-8">
                                <h3 className="text-xl font-semibold text-gray-800 mb-6">Body Metrics</h3>
                                <div className="space-y-6">
                                    <ModernSlider
                                        label="Height"
                                        value={assessmentData.height}
                                        onChange={(value) => updateAssessmentField('height', value)}
                                        min={100}
                                        max={250}
                                        unit=" cm"
                                    />
                                    <ModernSlider
                                        label="Weight"
                                        value={assessmentData.weight}
                                        onChange={(value) => updateAssessmentField('weight', value)}
                                        min={30}
                                        max={200}
                                        unit=" kg"
                                    />
                                </div>
                            </GlassCard>
                        </motion.div>

                        <motion.div variants={staggerItem}>
                            <GlassCard className="p-8">
                                <h3 className="text-xl font-semibold text-gray-800 mb-6">Vital Signs</h3>
                                <div className="space-y-6">
                                    <ModernSlider
                                        label="Systolic Blood Pressure"
                                        value={assessmentData.systolicBP}
                                        onChange={(value) => updateAssessmentField('systolicBP', value)}
                                        min={80}
                                        max={200}
                                        unit=" mmHg"
                                        colorGradient
                                    />
                                    <ModernSlider
                                        label="Diastolic Blood Pressure"
                                        value={assessmentData.diastolicBP}
                                        onChange={(value) => updateAssessmentField('diastolicBP', value)}
                                        min={50}
                                        max={130}
                                        unit=" mmHg"
                                        colorGradient
                                    />
                                </div>
                            </GlassCard>
                        </motion.div>

                        <motion.div variants={staggerItem}>
                            <GlassCard className="p-8">
                                <h3 className="text-xl font-semibold text-gray-800 mb-6">Medical Indicators</h3>
                                <div className="space-y-6">
                                    <PillSelector
                                        label="Cholesterol Level"
                                        options={cholesterolOptions}
                                        value={assessmentData.cholesterol}
                                        onChange={(value) => updateAssessmentField('cholesterol', value as any)}
                                    />
                                    <PillSelector
                                        label="Glucose Level"
                                        options={glucoseOptions}
                                        value={assessmentData.glucose}
                                        onChange={(value) => updateAssessmentField('glucose', value as any)}
                                    />
                                </div>
                            </GlassCard>
                        </motion.div>

                        <motion.div variants={staggerItem}>
                            <GlassCard className="p-8">
                                <h3 className="text-xl font-semibold text-gray-800 mb-6">Lifestyle Factors</h3>
                                <div className="space-y-5">
                                    <ToggleSwitch
                                        label="Do you smoke?"
                                        checked={assessmentData.smoking}
                                        onChange={(value) => updateAssessmentField('smoking', value)}
                                    />
                                    <ToggleSwitch
                                        label="Do you consume alcohol?"
                                        checked={assessmentData.alcohol}
                                        onChange={(value) => updateAssessmentField('alcohol', value)}
                                    />
                                    <ToggleSwitch
                                        label="Physically active?"
                                        checked={assessmentData.physicalActivity}
                                        onChange={(value) => updateAssessmentField('physicalActivity', value)}
                                    />
                                </div>
                            </GlassCard>
                        </motion.div>

                        <motion.button
                            variants={staggerItem}
                            onClick={handleAnalyze}
                            className="w-full py-5 bg-gradient-to-r from-medical-blue-500 to-medical-lavender-500 text-white text-lg font-semibold rounded-full shadow-glass hover:shadow-glow transition-all duration-300"
                            whileHover={{ scale: 1.02, y: -5 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Analyze My Heart Risk
                        </motion.button>
                    </motion.div>
                </div>
            </div>
        </PageTransition>
    );
};

export default Assessment;
