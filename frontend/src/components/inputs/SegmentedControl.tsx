import React from 'react';
import { motion } from 'framer-motion';

interface SegmentedControlProps {
    options: string[];
    value: string;
    onChange: (value: string) => void;
}

const SegmentedControl: React.FC<SegmentedControlProps> = ({ options, value, onChange }) => {
    return (
        <div className="relative flex items-center gap-2 p-1.5 bg-white bg-opacity-60 rounded-full shadow-soft">
            {options.map((option) => {
                const isSelected = value === option;
                return (
                    <button
                        key={option}
                        onClick={() => onChange(option)}
                        className="relative z-10 px-6 py-2.5 text-sm font-medium capitalize transition-colors duration-200"
                        style={{ color: isSelected ? '#fff' : '#6b7280' }}
                    >
                        {isSelected && (
                            <motion.div
                                layoutId="segmented-bg"
                                className="absolute inset-0 bg-gradient-to-r from-medical-blue-400 to-medical-lavender-400 rounded-full shadow-soft"
                                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                            />
                        )}
                        <span className="relative z-10">{option}</span>
                    </button>
                );
            })}
        </div>
    );
};

export default SegmentedControl;
