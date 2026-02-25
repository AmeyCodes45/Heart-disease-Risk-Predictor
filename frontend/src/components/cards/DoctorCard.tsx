import React from 'react';
import { motion } from 'framer-motion';
import type { Doctor } from '../../types/index';
import GlassCard from './GlassCard';
import { scaleIn } from '../../lib/animations';

interface DoctorCardProps {
    doctor: Doctor;
    delay?: number;
}

const DoctorCard: React.FC<DoctorCardProps> = ({ doctor, delay = 0 }) => {
    return (
        <motion.div
            variants={scaleIn}
            initial="initial"
            animate="animate"
            transition={{ delay }}
            whileHover={{ scale: 1.02, y: -5 }}
        >
            <GlassCard className="p-6">
                <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-medical-blue-400 to-medical-lavender-400 flex items-center justify-center text-white text-xl font-semibold">
                        {doctor.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-800">{doctor.name}</h3>
                        <p className="text-sm text-medical-lavender-600 mt-1">{doctor.specialization}</p>
                        <div className="mt-3 space-y-1">
                            <p className="text-sm text-gray-600 flex items-center gap-2">
                                <span className="text-medical-blue-500">📍</span>
                                {doctor.location}
                            </p>
                            <p className="text-sm text-gray-600 flex items-center gap-2">
                                <span className="text-medical-blue-500">📞</span>
                                {doctor.contactNumber}
                            </p>
                        </div>
                    </div>
                </div>
            </GlassCard>
        </motion.div>
    );
};

export default DoctorCard;
