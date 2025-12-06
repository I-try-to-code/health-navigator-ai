export interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

export interface Finding {
  id: string;
  name: string;
  nameLocal: string;
  confidence: number;
  infectious: boolean;
  explanation: string;
  explanationLocal: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  distance: string;
  rating: number;
  address: string;
  phone: string;
  openHours: string;
  lat: number;
  lng: number;
}

export interface ReportData {
  id: string;
  fileName: string;
  uploadedAt: Date;
  status: 'uploading' | 'processing' | 'completed' | 'error';
  summary: string;
  summaryLocal: string;
  inference: string;
  inferenceLocal: string;
  confidence: number;
  severity: number; // 0-10
  findings: Finding[];
  recommendedSpecialist: string;
  recommendedSpecialistLocal: string;
  bodyArea: string;
  bodyAreaLocal: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface NextStep {
  id: string;
  text: string;
  textLocal: string;
  icon: string;
  completed: boolean;
  explanation?: string;
  explanationLocal?: string;
}

export type UploadStatus = 'idle' | 'uploading' | 'processing' | 'completed' | 'error';

export interface Translations {
  [key: string]: {
    [languageCode: string]: string;
  };
}
