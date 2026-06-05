export type RiskLevel = 'High' | 'Moderate' | 'Safe';

export interface Patient {
  id: string;
  name: string;
  age: number;
  phone: string;
  familyHistory: boolean;
  symptoms: string[];
  riskLevel: RiskLevel;
  date: string;
  hasXRay: boolean;
}

const STORAGE_KEY = 'pinkshield_patients';

const defaultPatients: Patient[] = [
  {
    id: '1',
    name: 'سعاد أحمد',
    age: 45,
    phone: '01012345678',
    familyHistory: true,
    symptoms: ['Lump detected', 'Pain'],
    riskLevel: 'High',
    date: new Date().toISOString(),
    hasXRay: true,
  },
  {
    id: '2',
    name: 'فاطمة محمد',
    age: 32,
    phone: '01123456789',
    familyHistory: false,
    symptoms: ['Skin changes'],
    riskLevel: 'Moderate',
    date: new Date().toISOString(),
    hasXRay: false,
  },
  {
    id: '3',
    name: 'مريم علي',
    age: 28,
    phone: '01234567890',
    familyHistory: false,
    symptoms: [],
    riskLevel: 'Safe',
    date: new Date().toISOString(),
    hasXRay: false,
  }
];

export function getPatients(): Patient[] {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultPatients));
    return defaultPatients;
  }
  return JSON.parse(data);
}

export function savePatient(patient: Omit<Patient, 'id' | 'riskLevel' | 'date'>) {
  const patients = getPatients();
  
  // Mock AI Logic
  let riskLevel: RiskLevel = 'Safe';
  let score = 0;
  
  if (patient.age > 40) score += 1;
  if (patient.familyHistory) score += 3;
  if (patient.symptoms.length > 0) score += patient.symptoms.length;
  
  if (score >= 4) {
    riskLevel = 'High';
  } else if (score >= 2) {
    riskLevel = 'Moderate';
  }

  // Adding random factor to simulate AI's deeper analysis matching the prompt request
  const randomFactor = Math.random();
  if (randomFactor > 0.8 && riskLevel === 'Safe') riskLevel = 'Moderate';
  if (randomFactor > 0.9 && riskLevel === 'Moderate') riskLevel = 'High';

  const newPatient: Patient = {
    ...patient,
    id: Math.random().toString(36).substr(2, 9),
    riskLevel,
    date: new Date().toISOString(),
  };

  patients.push(newPatient);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(patients));
  return newPatient;
}

export function clearPatients() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultPatients));
}
