import React, { createContext, useContext, useState, type ReactNode } from 'react';
import type { PatientInfo, AssessmentData, PredictionResult } from '../types/index';

interface PatientContextType {
    patientInfo: PatientInfo | null;
    setPatientInfo: (info: PatientInfo) => void;
    assessmentData: AssessmentData;
    setAssessmentData: (data: AssessmentData) => void;
    updateAssessmentField: <K extends keyof AssessmentData>(field: K, value: AssessmentData[K]) => void;
    predictionResult: PredictionResult | null;
    setPredictionResult: (result: PredictionResult) => void;
    resetAssessment: () => void;   // keeps patientInfo (userId/phone preserved)
    resetAll: () => void;          // full reset — goes back to login
}

const defaultAssessmentData: AssessmentData = {
    age: 50,
    gender: 'male',
    height: 170,
    weight: 70,
    systolicBP: 120,
    diastolicBP: 80,
    cholesterol: 'normal',
    glucose: 'normal',
    smoking: false,
    alcohol: false,
    physicalActivity: true,
};

const PatientContext = createContext<PatientContextType | undefined>(undefined);

export const PatientProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [patientInfo, setPatientInfo] = useState<PatientInfo | null>(null);
    const [assessmentData, setAssessmentData] = useState<AssessmentData>(defaultAssessmentData);
    const [predictionResult, setPredictionResult] = useState<PredictionResult | null>(null);

    const updateAssessmentField = <K extends keyof AssessmentData>(
        field: K,
        value: AssessmentData[K]
    ) => {
        setAssessmentData(prev => ({ ...prev, [field]: value }));
    };

    // Recalculate: keep patientInfo (userId stays valid), only clear form + result
    const resetAssessment = () => {
        setAssessmentData(defaultAssessmentData);
        setPredictionResult(null);
    };

    // Full logout: clear everything
    const resetAll = () => {
        setPatientInfo(null);
        setAssessmentData(defaultAssessmentData);
        setPredictionResult(null);
    };

    return (
        <PatientContext.Provider
            value={{
                patientInfo,
                setPatientInfo,
                assessmentData,
                setAssessmentData,
                updateAssessmentField,
                predictionResult,
                setPredictionResult,
                resetAssessment,
                resetAll,
            }}
        >
            {children}
        </PatientContext.Provider>
    );
};

export const usePatient = () => {
    const context = useContext(PatientContext);
    if (!context) {
        throw new Error('usePatient must be used within PatientProvider');
    }
    return context;
};
