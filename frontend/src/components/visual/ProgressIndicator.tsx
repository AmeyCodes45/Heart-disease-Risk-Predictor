import React from 'react';
import { motion } from 'framer-motion';

interface ProgressIndicatorProps {
    currentStep: number;
    totalSteps: number;
}

const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({ currentStep, totalSteps }) => {
    const progress = (currentStep / totalSteps) * 100;

    return (
        <div className="w-full bg-white bg-opacity-50 rounded-full h-2 overflow-hidden">
            <motion.div
                className="h-full bg-gradient-to-r from-medical-blue-500 to-medical-lavender-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
            />
        </div>
    );
};

export default ProgressIndicator;
