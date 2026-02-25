import React from 'react';
import { motion } from 'framer-motion';

interface PillSelectorProps {
    label: string;
    options: { value: string; label: string }[];
    value: string;
    onChange: (value: string) => void;
}

const PillSelector: React.FC<PillSelectorProps> = ({ label, options, value, onChange }) => {
    return (
        <div className="space-y-3">
            <span className="text-sm font-medium text-gray-700">{label}</span>
            <div className="flex flex-wrap gap-3">
                {options.map((option) => {
                    const isSelected = value === option.value;
                    return (
                        <motion.button
                            key={option.value}
                            onClick={() => onChange(option.value)}
                            className={`px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 ${isSelected
                                    ? 'bg-gradient-to-r from-medical-blue-400 to-medical-lavender-400 text-white shadow-glow'
                                    : 'bg-white bg-opacity-60 text-gray-600 shadow-soft'
                                }`}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.98 }}
                            animate={{
                                boxShadow: isSelected
                                    ? '0 0 20px rgba(167, 139, 250, 0.3)'
                                    : '0 2px 15px -3px rgba(0, 0, 0, 0.07)',
                            }}
                        >
                            {option.label}
                        </motion.button>
                    );
                })}
            </div>
        </div>
    );
};

export default PillSelector;
