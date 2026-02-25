import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CityOption {
    value: string;
    label: string;
}

interface CityDropdownProps {
    value: string;
    onChange: (value: string) => void;
    options: CityOption[];
    placeholder?: string;
}

const CityDropdown: React.FC<CityDropdownProps> = ({
    value,
    onChange,
    options,
    placeholder = 'Select City',
}) => {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    const selectedLabel = options.find((o) => o.value === value)?.label ?? '';

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    return (
        <div ref={ref} className="relative">
            {/* Trigger button */}
            <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                className={`w-full px-4 pt-6 pb-2 bg-white bg-opacity-60 border-2 rounded-2xl outline-none transition-all duration-300 text-left text-base flex items-center justify-between ${open
                    ? 'border-medical-lavender-400 bg-white shadow-glow'
                    : 'border-gray-200'
                    }`}
            >
                <span className={selectedLabel ? 'text-gray-800' : 'text-transparent'}>
                    {selectedLabel || 'placeholder'}
                </span>
                <motion.svg
                    animate={{ rotate: open ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="w-4 h-4 text-gray-400 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </motion.svg>
            </button>

            {/* Floating label */}
            <label
                className={`absolute left-4 pointer-events-none transition-all duration-200 ${value || open
                    ? 'top-2 text-xs text-medical-lavender-600 font-medium'
                    : 'top-4 text-sm text-gray-400'
                    }`}
            >
                {placeholder}
            </label>

            {/* Dropdown panel */}
            <AnimatePresence>
                {open && (
                    <motion.ul
                        initial={{ opacity: 0, y: -8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.97 }}
                        transition={{ duration: 0.18 }}
                        className="absolute z-50 left-0 right-0 mt-2 bg-white bg-opacity-95 backdrop-blur-md border border-gray-100 rounded-2xl shadow-xl overflow-hidden max-h-56 overflow-y-auto"
                    >
                        {options.map((option) => (
                            <li key={option.value}>
                                <button
                                    type="button"
                                    onClick={() => {
                                        onChange(option.value);
                                        setOpen(false);
                                    }}
                                    className={`w-full text-left px-4 py-3 text-sm transition-colors duration-150 ${value === option.value
                                        ? 'bg-gradient-to-r from-medical-blue-50 to-medical-lavender-50 text-medical-lavender-700 font-semibold'
                                        : 'text-gray-700 hover:bg-gray-50'
                                        }`}
                                >
                                    {option.label}
                                </button>
                            </li>
                        ))}
                    </motion.ul>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CityDropdown;
