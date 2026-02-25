export interface PatientInfo {
    userId: string;
    fullName: string;
    phoneNumber: string;
    location: string;
}


export interface AssessmentData {
    age: number;
    gender: 'male' | 'female';
    height: number;
    weight: number;
    systolicBP: number;
    diastolicBP: number;
    cholesterol: 'normal' | 'above_normal' | 'high';
    glucose: 'normal' | 'above_normal' | 'high';
    smoking: boolean;
    alcohol: boolean;
    physicalActivity: boolean;
}


export interface PredictionResult {
    risk_probability: number;
    risk_level: 'low' | 'moderate' | 'high';
    shap_plot_base64: string;
}

export interface Doctor {
    name: string;
    specialization: string;
    location: string;
    contactNumber: string;
}
