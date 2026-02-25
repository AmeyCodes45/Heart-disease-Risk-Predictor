import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
    children: ReactNode;
    className?: string;
    strong?: boolean;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', strong = false }) => {
    return (
        <motion.div
            className={`${strong ? 'glass-card-strong' : 'glass-card'} rounded-4xl shadow-glass ${className}`}
            whileHover={{ boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.25)' }}
            transition={{ duration: 0.3 }}
        >
            {children}
        </motion.div>
    );
};

export default GlassCard;
