import React from 'react';
import { motion } from 'framer-motion';
import { float } from '../../lib/animations';

const FloatingShapes: React.FC = () => {
    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
            <motion.div
                variants={float}
                animate="animate"
                className="absolute top-20 left-10 w-64 h-64 bg-medical-lavender-300 rounded-full opacity-20 blur-3xl"
            />
            <motion.div
                variants={float}
                animate="animate"
                style={{ animationDelay: '1s' }}
                className="absolute top-40 right-20 w-80 h-80 bg-medical-blue-300 rounded-full opacity-20 blur-3xl"
            />
            <motion.div
                variants={float}
                animate="animate"
                style={{ animationDelay: '2s' }}
                className="absolute bottom-20 left-1/4 w-72 h-72 bg-medical-lavender-400 rounded-full opacity-15 blur-3xl"
            />
            <motion.div
                variants={float}
                animate="animate"
                style={{ animationDelay: '0.5s' }}
                className="absolute bottom-40 right-1/3 w-96 h-96 bg-medical-blue-200 rounded-full opacity-10 blur-3xl"
            />
        </div>
    );
};

export default FloatingShapes;
