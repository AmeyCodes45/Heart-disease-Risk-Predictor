import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageTransition from '../components/shared/PageTransition';
import FloatingShapes from '../components/visual/FloatingShapes';
import { fadeIn, slideUp } from '../lib/animations';

const Landing: React.FC = () => {
    const navigate = useNavigate();

    return (
        <PageTransition>
            <div className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
                <FloatingShapes />

                <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
                    <motion.h1
                        variants={fadeIn}
                        initial="initial"
                        animate="animate"
                        className="text-6xl md:text-7xl font-bold text-gradient leading-tight"
                    >
                        AI Powered Heart Risk Assessment
                    </motion.h1>

                    <motion.p
                        variants={slideUp}
                        initial="initial"
                        animate="animate"
                        transition={{ delay: 0.2 }}
                        className="text-xl md:text-2xl text-gray-700 max-w-2xl mx-auto leading-relaxed"
                    >
                        Early detection saves lives. Our deep learning model analyzes your health metrics
                        to provide personalized cardiovascular risk assessment with explainable AI insights.
                    </motion.p>

                    <motion.button
                        variants={slideUp}
                        initial="initial"
                        animate="animate"
                        transition={{ delay: 0.4 }}
                        onClick={() => navigate('/login')}
                        className="px-10 py-5 bg-gradient-to-r from-medical-blue-500 to-medical-lavender-500 text-white text-lg font-semibold rounded-full shadow-glass hover:shadow-glow transition-all duration-300"
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        Start Assessment
                    </motion.button>
                </div>

                <motion.footer
                    variants={fadeIn}
                    initial="initial"
                    animate="animate"
                    transition={{ delay: 0.6 }}
                    className="absolute bottom-8 left-0 right-0 z-10 text-center text-sm text-gray-600 space-y-2"
                >
                    <p>Built with advanced deep learning for accurate risk prediction</p>
                    <p className="text-xs">Research-backed • Privacy-focused • Clinically validated</p>
                </motion.footer>
            </div>
        </PageTransition>
    );
};

export default Landing;
