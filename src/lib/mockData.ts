import { ReportData, Doctor, NextStep, Finding } from "@/types";

export const mockFindings: Finding[] = [
  {
    id: "1",
    name: "Pneumonia",
    nameLocal: "निमोनिया",
    confidence: 78,
    infectious: true,
    explanation: "Inflammation of the lungs typically caused by infection. Shows as cloudy areas on X-ray.",
    explanationLocal: "फेफड़ों में सूजन जो आमतौर पर संक्रमण से होती है। एक्स-रे में धुंधले क्षेत्रों के रूप में दिखाई देती है।",
  },
  {
    id: "2",
    name: "Bronchitis",
    nameLocal: "ब्रोंकाइटिस",
    confidence: 45,
    infectious: true,
    explanation: "Inflammation of the bronchial tubes that carry air to and from your lungs.",
    explanationLocal: "श्वसन नलियों में सूजन जो आपके फेफड़ों में हवा ले जाती हैं।",
  },
];

export const mockReport: ReportData = {
  id: "report-001",
  fileName: "chest_xray_001.jpg",
  uploadedAt: new Date(),
  status: "completed",
  summary: "This report checks your lungs",
  summaryLocal: "यह रिपोर्ट आपके फेफड़ों की जांच करती है",
  inference: "Possible chest infection detected — 72% confidence. The X-ray shows signs of inflammation in the lower right lung area, consistent with early-stage pneumonia.",
  inferenceLocal: "संभावित फेफड़ों का संक्रमण पता चला — 72% विश्वास। एक्स-रे निचले दाएं फेफड़े के क्षेत्र में सूजन के संकेत दिखाता है, जो प्रारंभिक चरण के निमोनिया के अनुरूप है।",
  confidence: 72,
  severity: 5,
  findings: mockFindings,
  recommendedSpecialist: "Pulmonologist",
  recommendedSpecialistLocal: "पल्मोनोलॉजिस्ट (फेफड़ों के विशेषज्ञ)",
  bodyArea: "Lungs",
  bodyAreaLocal: "फेफड़े",
};

export const mockDoctors: Doctor[] = [
  {
    id: "doc-1",
    name: "Dr. Priya Sharma",
    specialty: "Pulmonologist",
    distance: "1.2 km",
    rating: 4.8,
    address: "Apollo Hospital, Sector 15",
    phone: "+91 98765 43210",
    openHours: "9:00 AM - 6:00 PM",
    lat: 28.6139,
    lng: 77.2090,
  },
  {
    id: "doc-2",
    name: "Dr. Rajesh Kumar",
    specialty: "General Physician",
    distance: "0.8 km",
    rating: 4.5,
    address: "City Medical Center, Main Road",
    phone: "+91 98765 43211",
    openHours: "8:00 AM - 8:00 PM",
    lat: 28.6145,
    lng: 77.2100,
  },
  {
    id: "doc-3",
    name: "Dr. Anita Verma",
    specialty: "Pulmonologist",
    distance: "2.5 km",
    rating: 4.9,
    address: "Max Healthcare, Ring Road",
    phone: "+91 98765 43212",
    openHours: "10:00 AM - 7:00 PM",
    lat: 28.6160,
    lng: 77.2080,
  },
];

export const mockNextSteps: NextStep[] = [
  {
    id: "step-1",
    text: "Drink warm fluids frequently",
    textLocal: "बार-बार गर्म तरल पदार्थ पिएं",
    icon: "droplet",
    completed: false,
    explanation: "Helps thin mucus and keeps you hydrated",
    explanationLocal: "बलगम को पतला करने और आपको हाइड्रेटेड रखने में मदद करता है",
  },
  {
    id: "step-2",
    text: "Wear a mask around others",
    textLocal: "दूसरों के आसपास मास्क पहनें",
    icon: "shield",
    completed: false,
    explanation: "Prevents spreading infection to family members",
    explanationLocal: "परिवार के सदस्यों में संक्रमण फैलने से रोकता है",
  },
  {
    id: "step-3",
    text: "Visit the specialist within 48 hours",
    textLocal: "48 घंटे के भीतर विशेषज्ञ से मिलें",
    icon: "calendar",
    completed: false,
    explanation: "Early treatment leads to faster recovery",
    explanationLocal: "जल्दी इलाज से तेजी से ठीक होने में मदद मिलती है",
  },
  {
    id: "step-4",
    text: "Call the doctor if you have high fever",
    textLocal: "तेज बुखार होने पर डॉक्टर को कॉल करें",
    icon: "thermometer",
    completed: false,
    explanation: "Fever above 102°F needs immediate attention",
    explanationLocal: "102°F से ऊपर बुखार पर तुरंत ध्यान देने की जरूरत है",
  },
  {
    id: "step-5",
    text: "Get adequate rest",
    textLocal: "पर्याप्त आराम करें",
    icon: "moon",
    completed: false,
    explanation: "Rest helps your body fight the infection",
    explanationLocal: "आराम आपके शरीर को संक्रमण से लड़ने में मदद करता है",
  },
];

export const qaResponses: Record<string, { en: string; hi: string }> = {
  "isInfectious": {
    en: "Based on the analysis, this condition appears to be infectious. Pneumonia can spread through respiratory droplets when an infected person coughs or sneezes. It's recommended to wear a mask and maintain distance from family members, especially children and elderly.",
    hi: "विश्लेषण के आधार पर, यह स्थिति संक्रामक प्रतीत होती है। निमोनिया श्वसन बूंदों के माध्यम से फैल सकता है जब कोई संक्रमित व्यक्ति खांसता या छींकता है। परिवार के सदस्यों, विशेष रूप से बच्चों और बुजुर्गों से मास्क पहनने और दूरी बनाए रखने की सिफारिश की जाती है।",
  },
  "howUrgent": {
    en: "With a severity score of 5/10, this is considered moderately urgent. You should see a doctor within the next 24-48 hours. However, if you experience difficulty breathing, chest pain, or fever above 103°F, seek immediate medical attention.",
    hi: "5/10 की गंभीरता स्कोर के साथ, इसे मध्यम रूप से जरूरी माना जाता है। आपको अगले 24-48 घंटों के भीतर डॉक्टर से मिलना चाहिए। हालांकि, अगर आपको सांस लेने में कठिनाई, सीने में दर्द, या 103°F से ऊपर बुखार हो, तो तुरंत चिकित्सा सहायता लें।",
  },
  "whatMedicines": {
    en: "Common treatments for pneumonia may include antibiotics (if bacterial), fever reducers like paracetamol, and cough medicine. However, only a qualified doctor can prescribe the right medication based on your specific condition. Please consult with the recommended specialist.",
    hi: "निमोनिया के सामान्य उपचार में एंटीबायोटिक्स (यदि बैक्टीरियल है), पेरासिटामोल जैसी बुखार कम करने वाली दवाएं, और खांसी की दवा शामिल हो सकती हैं। हालांकि, केवल एक योग्य डॉक्टर ही आपकी विशिष्ट स्थिति के आधार पर सही दवा लिख सकता है। कृपया अनुशंसित विशेषज्ञ से परामर्श करें।",
  },
  "canFamilyGetInfected": {
    en: "Yes, family members can potentially get infected, especially if they're in close contact. The risk is higher for elderly family members, young children, and those with weakened immune systems. Precautions include wearing masks, frequent handwashing, and avoiding sharing utensils.",
    hi: "हां, परिवार के सदस्य संभावित रूप से संक्रमित हो सकते हैं, खासकर अगर वे नजदीकी संपर्क में हैं। बुजुर्ग परिवार के सदस्यों, छोटे बच्चों और कमजोर प्रतिरक्षा प्रणाली वाले लोगों के लिए जोखिम अधिक है। सावधानियों में मास्क पहनना, बार-बार हाथ धोना और बर्तन साझा करने से बचना शामिल है।",
  },
};
