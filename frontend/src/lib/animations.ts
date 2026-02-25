import type { Variants } from 'framer-motion';

export const pageTransition: Variants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
};

export const fadeIn: Variants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
};

export const slideUp: Variants = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
};

export const scaleIn: Variants = {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
};

export const staggerContainer: Variants = {
    initial: {},
    animate: {
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2,
        },
    },
};

export const staggerItem: Variants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
};

export const glowPulse: Variants = {
    initial: { boxShadow: '0 0 0px rgba(167, 139, 250, 0)' },
    animate: {
        boxShadow: [
            '0 0 0px rgba(167, 139, 250, 0)',
            '0 0 20px rgba(167, 139, 250, 0.3)',
            '0 0 0px rgba(167, 139, 250, 0)',
        ],
        transition: { duration: 2, repeat: Infinity },
    },
};

export const heartbeat: Variants = {
    animate: {
        scale: [1, 1.1, 1, 1.1, 1],
        transition: { duration: 1.5, repeat: Infinity },
    },
};

export const float: Variants = {
    animate: {
        y: [-10, 10, -10],
        transition: { duration: 6, repeat: Infinity },
    },
};
