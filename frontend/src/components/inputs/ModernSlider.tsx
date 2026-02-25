import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface ModernSliderProps {
    label: string;
    value: number;
    onChange: (value: number) => void;
    min: number;
    max: number;
    step?: number;
    unit?: string;
    colorGradient?: boolean;
}

const ModernSlider: React.FC<ModernSliderProps> = ({
    label,
    value,
    onChange,
    min,
    max,
    step = 1,
    unit = '',
    colorGradient = false,
}) => {
    const [isDragging, setIsDragging] = useState(false);
    const percentage = ((value - min) / (max - min)) * 100;

    const getGradientColor = () => {
        if (!colorGradient) return 'from-medical-blue-400 to-medical-lavender-400';
        if (percentage < 40) return 'from-medical-green-400 to-medical-blue-400';
        if (percentage < 70) return 'from-medical-blue-400 to-medical-yellow-400';
        return 'from-medical-yellow-400 to-medical-red-400';
    };

    return (
        <div className="space-y-3">
            <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">{label}</span>
                <motion.div
                    className={`px-4 py-2 bg-gradient-to-r ${getGradientColor()} rounded-full shadow-soft`}
                    animate={{ scale: isDragging ? 1.05 : 1 }}
                >
                    <span className="text-white font-semibold">
                        {value}{unit}
                    </span>
                </motion.div>
            </div>
            <div className="relative h-2">
                <div className="absolute inset-0 bg-gray-200 rounded-full" />
                <motion.div
                    className={`absolute left-0 top-0 h-2 bg-gradient-to-r ${getGradientColor()} rounded-full`}
                    style={{ width: `${percentage}%` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.3 }}
                />
                <input
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={value}
                    onChange={(e) => onChange(Number(e.target.value))}
                    onMouseDown={() => setIsDragging(true)}
                    onMouseUp={() => setIsDragging(false)}
                    onTouchStart={() => setIsDragging(true)}
                    onTouchEnd={() => setIsDragging(false)}
                    className="absolute inset-0 w-full opacity-0 cursor-pointer"
                />
            </div>
        </div>
    );
};

export default ModernSlider;
