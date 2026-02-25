import React from 'react';
import { motion } from 'framer-motion';

interface ToggleSwitchProps {
    label: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ label, checked, onChange }) => {
    return (
        <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">{label}</span>
            <button
                onClick={() => onChange(!checked)}
                className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${checked ? 'bg-gradient-to-r from-medical-blue-400 to-medical-lavender-400' : 'bg-gray-300'
                    }`}
            >
                <motion.div
                    className="absolute top-1 w-5 h-5 bg-white rounded-full shadow-md"
                    animate={{ x: checked ? 32 : 4 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
            </button>
        </div>
    );
};

export default ToggleSwitch;
