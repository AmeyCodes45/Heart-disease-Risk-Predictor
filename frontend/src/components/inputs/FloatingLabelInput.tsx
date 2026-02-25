import React, { useState } from 'react';

interface FloatingLabelInputProps {
    label: string;
    type?: string;
    value: string;
    onChange: (value: string) => void;
}

const FloatingLabelInput: React.FC<FloatingLabelInputProps> = ({
    label,
    type = 'text',
    value,
    onChange,
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const isFloated = isFocused || value.length > 0;

    return (
        <div className="relative">
            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder=""
                className="w-full px-4 pt-6 pb-2 bg-white bg-opacity-60 border-2 border-gray-200 rounded-2xl outline-none transition-all duration-300 focus:border-medical-lavender-400 focus:bg-white focus:shadow-glow text-gray-800 text-base"
            />
            <label
                className={`absolute left-4 pointer-events-none transition-all duration-200 ${isFloated
                    ? 'top-2 text-xs text-medical-lavender-600 font-medium'
                    : 'top-4 text-sm text-gray-400'
                    }`}
            >
                {label}
            </label>
        </div>
    );
};

export default FloatingLabelInput;
