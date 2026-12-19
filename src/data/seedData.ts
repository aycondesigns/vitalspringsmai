import {
  AccessLog,
  Appointment,
  HealthcareCentre,
  HealthcareWorker,
  MedicalRecord,
  Patient,
  MEDICAL_DISCLAIMER,
} from '../types/models';

export const SEED_PATIENTS: Patient[] = [
  {
    id: 'VS-KW-10482',
    fullName: 'Amina Yusuf',
    dateOfBirth: '1997-04-12',
    gender: 'Female',
    phone: '+234 803 551 2048',
    email: 'amina.yusuf@demo.vitalsprings.ng',
    address: '14 Tanke Bubu Road, beside Tipper Garage, Ilorin',
    state: 'Kwara',
    lga: 'Ilorin South',
    bloodGroup: 'O+',
    genotype: 'AA',
    allergies: ['Penicillin (hives / skin rash)', 'Dust mites'],
    medicalConditions: ['Mild intermittent asthma'],
    currentMedications: ['Salbutamol inhaler 100mcg (as needed for wheezing)'],
    emergencyContact: {
      name: 'Ibrahim Yusuf',
      relationship: 'Brother',
      phone: '+234 805 712 8890',
    },
    qrIdentifier: 'vs-token-amina-10482',
    avatarUrl: '/src/assets/images/avatar_patient_amina_1797669886237.jpg',
    isDemoRecord: true,
    createdAt: '2026-09-14T09:15:00.000Z',
  },
  {
    id: 'VS-KW-20914',
    fullName: 'Babatunde Ogunleye',
    dateOfBirth: '1983-11-28',
    gender: 'Male',
    phone: '+234 806 239 4410',
    email: 'tunde.ogunleye@demo.vitalsprings.ng',
    address: '8 Fate Road, near Maraba Junction, Ilorin',
    state: 'Kwara',
    lga: 'Ilorin West',
    bloodGroup: 'A+',
    genotype: 'AA',
    allergies: [],
    medicalConditions: ['Essential hypertension (diagnosed 2023)'],
    currentMedications: ['Amlodipine 5mg tablet once daily'],
    emergencyContact: {
      name: 'Funke Ogunleye',
      relationship: 'Spouse',
      phone: '+234 809 304 1175',
    },
    qrIdentifier: 'vs-token-tunde-20914',
    avatarUrl: '/src/assets/images/avatar_patient_tunde_1797669887000.jpg',
    isDemoRecord: true,
    createdAt: '2026-08-03T11:40:00.000Z',
  },
  {
    id: 'VS-KW-31750',
    fullName: 'Zainab Ibrahim',
    dateOfBirth: '1976-07-19',
    gender: 'Female',
    phone: '+234 812 884 0031',
    email: 'zainab.ibrahim@demo.vitalsprings.ng',
    address: '22 Commissioners Quarters, GRA, Ilorin',
    state: 'Kwara',
    lga: 'Ilorin East',
    bloodGroup: 'B+',
    genotype: 'AS',
    allergies: ['Sulfonamides / Septrin (severe itching)'],
    medicalConditions: ['Type 2 diabetes mellitus', 'Sickle cell trait (AS)'],
    currentMedications: ['Metformin 500mg twice daily with meals'],
    emergencyContact: {
      name: 'Dr. Musa Ibrahim',
      relationship: 'Husband',
      phone: '+234 803 440 9921',
    },
    qrIdentifier: 'vs-token-zainab-31750',
    isDemoRecord: true,
    createdAt: '2026-10-01T14:20:00.000Z',
  },
];

export const SEED_WORKERS: HealthcareWorker[] = [
  {
    id: 'HW-ILR-01',
    name: 'Dr. Sadiq Bello',
    role: 'Emergency Medicine Physician (Demo)',
    organisation: 'Ilorin Regional Hospital (Sample Profile)',
    licenseLabel: 'Demo Clinician Access',
    avatarUrl: '/src/assets/images/avatar_clinician_sadiq_1797669886915.jpg',
    accessPermissions: ['emergency_qr_scan', 'patient_search', 'view_verified_records', 'audit_log_view'],
    isDemoAccount: true,
  },
];

export const SEED_RECORDS: MedicalRecord[] = [
  {
    id: 'rec-amina-001',
    patientId: 'VS-KW-10482',
    title: 'Full Blood Count & Malaria Parasite Screening',
    category: 'Laboratory Results',
    facilityName: 'Harmony Diagnostic Lab, Tanke (Sample)',
    reportDate: '2026-11-18',
    uploadDate: '2026-11-18T15:10:00.000Z',
    originalFile: {
      fileName: 'FBC_Malaria_AminaYusuf_Nov2026.txt',
      mimeType: 'text/plain',
      sizeBytes: 912,
      storageKey: 'inline',
      inlineText: `SAMPLE LABORATORY REPORT (FICTIONAL DEMO DATA)
Facility: Harmony Diagnostic Lab, Tanke Road, Ilorin, Kwara State
Patient: Amina Yusuf | ID: VS-KW-10482 | Sex: Female | Age: 29
Sample Date: 18 November 2026

TEST: Full Blood Count (FBC) & Malaria RDT
- Haemoglobin (Hb): 10.6 g/dL   [Ref: 12.0 - 15.5 g/dL]   FLAG: LOW
- Packed Cell Volume (PCV): 32% [Ref: 36% - 46%]          FLAG: LOW
- White Blood Cell (WBC): 6.8 x10^9/L [Ref: 4.0 - 11.0]   NORMAL
- Platelets: 245 x10^9/L        [Ref: 150 - 400]          NORMAL
- Eosinophils: 7%               [Ref: 1% - 4%]            FLAG: HIGH
- Malaria Parasite (RDT): Negative

Notes: Mild microcytic tendency noted on film. Follow-up clinical review recommended.
Allergy reminder noted by patient: Penicillin.`,
      uploadedAt: '2026-11-18T15:10:00.000Z',
    },
    extractedInformation: {
      allergies: ['Penicillin'],
      conditions: [],
      medications: [],
      labs: [
        { name: 'Haemoglobin (Hb)', value: '10.6', unit: 'g/dL', flag: 'Low' },
        { name: 'PCV', value: '32', unit: '%', flag: 'Low' },
        { name: 'Eosinophils', value: '7', unit: '%', flag: 'High' },
        { name: 'Malaria RDT', value: 'Negative', unit: '', flag: 'Normal' },
      ],
    },
    aiSummary: {
      about:
        'This is a routine blood count and malaria rapid test done at a Tanke laboratory in November 2026.',
      keyFindings: [
        'Malaria rapid test (RDT) is negative.',
        'White blood cell count and platelets are within the laboratory’s normal ranges.',
        'Haemoglobin (10.6 g/dL) and PCV (32%) are slightly below the listed female reference range.',
        'Eosinophils (7%) are slightly above the listed reference range.',
      ],
      termsExplained: [
        {
          term: 'Haemoglobin (Hb)',
          explanation: 'The protein in red blood cells that carries oxygen around your body.',
        },
        {
          term: 'PCV (Packed Cell Volume)',
          explanation: 'The percentage of your blood made up of red blood cells.',
        },
        {
          term: 'Eosinophils',
          explanation:
            'A type of white blood cell that can rise with allergies, asthma, or certain infections.',
        },
      ],
      abnormalValues: [
        {
          name: 'Haemoglobin (Hb)',
          reportedValue: '10.6 g/dL',
          referenceRange: '12.0 - 15.5 g/dL',
          flag: 'Low',
          note: 'Below the laboratory reference range; requires clinical review.',
        },
        {
          name: 'Packed Cell Volume (PCV)',
          reportedValue: '32%',
          referenceRange: '36% - 46%',
          flag: 'Low',
          note: 'Below the typical range listed on this report.',
        },
        {
          name: 'Eosinophils',
          reportedValue: '7%',
          referenceRange: '1% - 4%',
          flag: 'High',
          note: 'Slightly elevated; can be influenced by allergy or airway history.',
        },
      ],
      generalMeaning:
        'Mildly low haemoglobin and PCV can be caused by many factors such as iron deficiency, nutrition, or recent blood loss. Slightly raised eosinophils sometimes occur alongside allergies or asthma. Laboratory reference ranges and your doctor’s clinical context matter before drawing conclusions.',
      questionsForDoctor: [
        'Should I have iron studies or a follow-up blood count checked?',
        'Could my slightly raised eosinophils relate to my dust allergy or asthma?',
        'Are there dietary adjustments I should consider alongside medical review?',
      ],
      requiringProfessionalReview: [
        'Low haemoglobin (10.6 g/dL) and PCV (32%)',
        'Comment regarding mild microcytic tendency on blood film',
      ],
      missingOrUnclear: ['No ordering doctor name or follow-up appointment date printed on the sample.'],
      extractedProfileHints: {
        allergies: ['Penicillin'],
        conditions: [],
        medications: [],
        labs: [
          { name: 'Haemoglobin (Hb)', value: '10.6', unit: 'g/dL', flag: 'Low' },
          { name: 'PCV', value: '32', unit: '%', flag: 'Low' },
          { name: 'Eosinophils', value: '7', unit: '%', flag: 'High' },
        ],
      },
      analysedAt: '2026-11-18T15:14:00.000Z',
      model: 'Sample Pre-loaded Summary',
      disclaimer: MEDICAL_DISCLAIMER,
    },
    approvalStatus: 'verified',
    verifiedAt: '2026-11-18T16:02:00.000Z',
    isDemoRecord: true,
  },
  {
    id: 'rec-amina-002',
    patientId: 'VS-KW-10482',
    title: 'Asthma Clinic Prescription Note',
    category: 'Prescriptions',
    facilityName: 'Unity Clinic, Ilorin South (Sample)',
    reportDate: '2026-10-05',
    uploadDate: '2026-10-05T10:30:00.000Z',
    originalFile: {
      fileName: 'Asthma_Rx_AminaYusuf_Oct2026.txt',
      mimeType: 'text/plain',
      sizeBytes: 498,
      storageKey: 'inline',
      inlineText: `SAMPLE PRESCRIPTION NOTE (FICTIONAL DEMO DATA)
Facility: Unity Clinic, Ilorin South, Kwara State
Patient: Amina Yusuf | ID: VS-KW-10482
Date: 05 October 2026

Assessment written by clinic: Mild intermittent asthma follow-up.
Prescribed:
1. Salbutamol HFA Inhaler 100mcg — 2 puffs as needed for shortness of breath or wheezing.
Avoid: Penicillin-class antibiotics (patient-reported rash).
Review in 3 months or earlier if rescue inhaler is needed more than twice weekly.`,
      uploadedAt: '2026-10-05T10:30:00.000Z',
    },
    approvalStatus: 'awaiting_approval',
    extractedInformation: {
      allergies: ['Penicillin-class antibiotics'],
      conditions: ['Mild intermittent asthma'],
      medications: ['Salbutamol HFA Inhaler 100mcg'],
      labs: [],
    },
    isDemoRecord: true,
  },
  {
    id: 'rec-tunde-001',
    patientId: 'VS-KW-20914',
    title: 'Fasting Lipid Profile & Blood Pressure Review',
    category: 'Laboratory Results',
    facilityName: 'Fate Care Diagnostics, Ilorin (Sample)',
    reportDate: '2026-11-02',
    uploadDate: '2026-11-02T12:00:00.000Z',
    originalFile: {
      fileName: 'Lipid_BP_BabatundeOgunleye_Nov2026.txt',
      mimeType: 'text/plain',
      sizeBytes: 642,
      storageKey: 'inline',
      inlineText: `SAMPLE LABORATORY REPORT (FICTIONAL DEMO DATA)
Facility: Fate Care Diagnostics, Ilorin West, Kwara State
Patient: Babatunde Ogunleye | ID: VS-KW-20914 | Sex: Male | Age: 43
Date: 02 November 2026

Blood Pressure (Clinic reading): 138/88 mmHg
Fasting Lipid Profile:
- Total Cholesterol: 218 mg/dL [Ref: < 200 mg/dL]  FLAG: BORDERLINE HIGH
- LDL Cholesterol: 136 mg/dL   [Ref: < 100 mg/dL]  FLAG: HIGH
- HDL Cholesterol: 44 mg/dL    [Ref: >= 40 mg/dL]  NORMAL
- Triglycerides: 142 mg/dL     [Ref: < 150 mg/dL]  NORMAL
- Fasting Blood Glucose: 94 mg/dL [Ref: 70 - 99]   NORMAL
Current medication listed: Amlodipine 5mg OD.`,
      uploadedAt: '2026-11-02T12:00:00.000Z',
    },
    approvalStatus: 'verified',
    verifiedAt: '2026-11-03T08:15:00.000Z',
    extractedInformation: {
      allergies: [],
      conditions: ['Elevated blood pressure'],
      medications: ['Amlodipine 5mg once daily'],
      labs: [
        { name: 'Total Cholesterol', value: '218', unit: 'mg/dL', flag: 'Borderline' },
        { name: 'LDL Cholesterol', value: '136', unit: 'mg/dL', flag: 'High' },
        { name: 'Fasting Blood Glucose', value: '94', unit: 'mg/dL', flag: 'Normal' },
      ],
    },
    isDemoRecord: true,
  },
  {
    id: 'rec-tunde-002',
    patientId: 'VS-KW-20914',
    title: 'Hospital Observation Discharge Summary',
    category: 'Discharge Summaries',
    facilityName: 'Ilorin Regional Hospital (Sample)',
    reportDate: '2025-12-11',
    uploadDate: '2025-12-12T09:20:00.000Z',
    originalFile: {
      fileName: 'Discharge_Summary_Tunde_Dec2025.txt',
      mimeType: 'text/plain',
      sizeBytes: 540,
      storageKey: 'inline',
      inlineText: `SAMPLE DISCHARGE SUMMARY (FICTIONAL DEMO DATA)
Facility: Ilorin Regional Hospital, Kwara State
Patient: Babatunde Ogunleye | ID: VS-KW-20914
Admission: 10 Dec 2025 | Discharge: 11 Dec 2025

Reason for observation: Acute headache and elevated BP (170/104 mmHg).
Stabilised on rest and regular antihypertensive therapy.
Discharge medication: Amlodipine 5mg once daily.
Follow-up: Outpatient medicine clinic in 2 weeks. Seek urgent care for chest pain, vision changes, or weakness.`,
      uploadedAt: '2025-12-12T09:20:00.000Z',
    },
    approvalStatus: 'unanalysed',
    isDemoRecord: true,
  },
  {
    id: 'rec-zainab-001',
    patientId: 'VS-KW-31750',
    title: 'HbA1c & Kidney Function Panel',
    category: 'Laboratory Results',
    facilityName: 'GRA Specialist Lab, Ilorin (Sample)',
    reportDate: '2026-11-24',
    uploadDate: '2026-11-24T13:45:00.000Z',
    originalFile: {
      fileName: 'HbA1c_Renal_ZainabIbrahim_Nov2026.txt',
      mimeType: 'text/plain',
      sizeBytes: 615,
      storageKey: 'inline',
      inlineText: `SAMPLE LABORATORY REPORT (FICTIONAL DEMO DATA)
Facility: GRA Specialist Lab, Ilorin East, Kwara State
Patient: Zainab Ibrahim | ID: VS-KW-31750 | Sex: Female | Age: 50
Date: 24 November 2026

HbA1c (Glycated Haemoglobin): 7.4% [Target range varies; general non-diabetic < 5.7%] FLAG: HIGH
Fasting Plasma Glucose: 138 mg/dL [Ref: 70 - 99 mg/dL] FLAG: HIGH
Serum Creatinine: 0.85 mg/dL [Ref: 0.6 - 1.1 mg/dL] NORMAL
eGFR: > 85 mL/min/1.73m2 NORMAL
Recorded medication: Metformin 500mg BD.
Allergy alert on requisition: Sulfonamides (Septrin).`,
      uploadedAt: '2026-11-24T13:45:00.000Z',
    },
    approvalStatus: 'verified',
    verifiedAt: '2026-11-25T10:12:00.000Z',
    extractedInformation: {
      allergies: ['Sulfonamides (Septrin)'],
      conditions: ['Type 2 diabetes mellitus'],
      medications: ['Metformin 500mg twice daily'],
      labs: [
        { name: 'HbA1c', value: '7.4', unit: '%', flag: 'High' },
        { name: 'Fasting Plasma Glucose', value: '138', unit: 'mg/dL', flag: 'High' },
        { name: 'Serum Creatinine', value: '0.85', unit: 'mg/dL', flag: 'Normal' },
      ],
    },
    isDemoRecord: true,
  },
  {
    id: 'rec-zainab-002',
    patientId: 'VS-KW-31750',
    title: 'Abdominal Ultrasound Report',
    category: 'Scan and Imaging Reports',
    facilityName: 'Sabi Imaging Centre, Ilorin (Sample)',
    reportDate: '2026-07-08',
    uploadDate: '2026-07-08T16:10:00.000Z',
    originalFile: {
      fileName: 'Abdominal_US_Zainab_Jul2026.txt',
      mimeType: 'text/plain',
      sizeBytes: 485,
      storageKey: 'inline',
      inlineText: `SAMPLE IMAGING REPORT (FICTIONAL DEMO DATA)
Facility: Sabi Imaging Centre, Ilorin, Kwara State
Patient: Zainab Ibrahim | ID: VS-KW-31750
Date: 08 July 2026

Exam: Abdominal Ultrasound Scan
Findings:
- Liver: Normal size; mildly increased echogenicity consistent with mild fatty change.
- Gallbladder: Normal wall, no calculi seen.
- Kidneys: Bilateral normal cortical thickness and size.
- Spleen & Pancreas: Unremarkable.
Impression: Mild fatty liver appearance; correlate clinically with metabolic profile.`,
      uploadedAt: '2026-07-08T16:10:00.000Z',
    },
    approvalStatus: 'unanalysed',
    isDemoRecord: true,
  },
];

export const SEED_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-001',
    patientId: 'VS-KW-10482',
    title: 'Routine Asthma & Blood Count Review',
    facility: 'Unity Clinic, Ilorin South (Sample)',
    doctorName: 'Dr. K. Adeyemi',
    date: '2027-01-08',
    time: '10:30',
    notes: 'Bring November 2026 Full Blood Count report and ask about eosinophils.',
    status: 'upcoming',
  },
  {
    id: 'apt-002',
    patientId: 'VS-KW-10482',
    title: 'Dental Check-up & Scaling',
    facility: 'GRA Smile Care, Ilorin (Sample)',
    doctorName: 'Dr. O. Lawal',
    date: '2027-01-22',
    time: '14:00',
    notes: 'Remind clinic of Penicillin allergy.',
    status: 'upcoming',
  },
  {
    id: 'apt-003',
    patientId: 'VS-KW-20914',
    title: 'Hypertension & Lipid Follow-up',
    facility: 'Ilorin Regional Hospital (Sample)',
    doctorName: 'Dr. S. Bello',
    date: '2027-01-14',
    time: '09:00',
    notes: 'Bring morning home blood pressure readings.',
    status: 'upcoming',
  },
];

export const SEED_ACCESS_LOGS: AccessLog[] = [
  {
    id: 'log-001',
    workerId: 'HW-ILR-01',
    workerName: 'Dr. Sadiq Bello',
    patientId: 'VS-KW-20914',
    patientName: 'Babatunde Ogunleye',
    accessTime: '2026-12-18T14:22:00.000Z',
    accessMethod: 'qr_scan',
    accessReason: 'Emergency triage — headache & BP review (demo)',
  },
  {
    id: 'log-002',
    workerId: 'HW-ILR-01',
    workerName: 'Dr. Sadiq Bello',
    patientId: 'VS-KW-10482',
    patientName: 'Amina Yusuf',
    accessTime: '2026-12-17T09:48:00.000Z',
    accessMethod: 'patient_search',
    accessReason: 'Routine outpatient allergy verification (demo)',
  },
];

export const HEALTHCARE_CENTRES: HealthcareCentre[] = [
  {
    id: 'ctr-uith',
    name: 'University of Ilorin Teaching Hospital (UITH)',
    type: 'Teaching Hospital',
    address: 'Old Jebba Road, Oke-Ose, P.M.B. 1459, Ilorin',
    lga: 'Ilorin East',
    state: 'Kwara',
    phone: '+234 805 576 3942',
    altPhones: ['+234 813 787 5019'],
    email: 'info@uithilorin.org.ng',
    emergencyUnit: true,
    hours: 'Open 24 Hours (Daily)',
    services: [
      'Accident & Emergency (24/7)',
      'Internal Medicine',
      'General & Specialist Surgery',
      'Paediatrics',
      'Obstetrics & Gynaecology',
      'Ophthalmology',
      'Psychiatry',
      'Radiology & Imaging',
      'Haematology & Chemical Pathology',
      'Microbiology Lab',
    ],
    latitude: 8.4872,
    longitude: 4.6746,
  },
  {
    id: 'ctr-kwasuth',
    name: 'Kwara State University Teaching Hospital (KWASUTH)',
    type: 'Teaching Hospital',
    address: 'Surulere Road, Oke-Erin, Ilorin',
    lga: 'Ilorin West',
    state: 'Kwara',
    phone: '+234 806 452 6106',
    altPhones: ['+234 806 790 4424', '+234 704 256 8855'],
    email: 'info@kwasuth.org.ng',
    emergencyUnit: true,
    hours: 'Open 24 Hours (Daily)',
    services: [
      'Accident & Emergency',
      'General Outpatient Clinics',
      'Inpatient Admission Wards',
      'Maternity & Antenatal Care',
      'General Surgery',
      'Laboratory & Diagnostics',
      'Pharmacy',
    ],
    latitude: 8.4912,
    longitude: 4.5425,
  },
  {
    id: 'ctr-sobi',
    name: 'Sobi Specialist Hospital, Ilorin',
    type: 'Specialist Hospital',
    address: 'Sobi Road, Alagbado Area, Ilorin',
    lga: 'Ilorin East',
    state: 'Kwara',
    phone: '+234 809 729 0442',
    altPhones: ['+234 813 799 4848'],
    emergencyUnit: true,
    hours: 'Open 24 Hours (Daily)',
    services: [
      'Emergency & Trauma Care',
      'Maternal Care & Labour / C-Section',
      'Paediatrics & Immunisation',
      'Internal Medicine',
      'General Surgery',
      'Blood Pressure & Chronic Care',
      'Public Health Laboratory',
    ],
    latitude: 8.5321,
    longitude: 4.5772,
  },
  {
    id: 'ctr-civil',
    name: 'Civil Service Hospital, GRA Ilorin',
    type: 'General Hospital',
    address: 'Ilofa Road, Government Reservation Area (GRA), Ilorin',
    lga: 'Ilorin East',
    state: 'Kwara',
    phone: '+234 803 346 0313',
    altPhones: ['+234 808 814 7904', '+234 903 742 8430'],
    emergencyUnit: true,
    hours: 'Open 24 Hours (Daily)',
    services: [
      'General Outpatient Care',
      'Urgent & Minor Injury Care',
      'Routine Health Checkups',
      'Laboratory Blood Work',
      'Ultrasound & X-Ray Imaging',
      'Antenatal & Family Planning',
      'Inpatient Treatment',
    ],
    latitude: 8.4979,
    longitude: 4.5819,
  },
  {
    id: 'ctr-children',
    name: 'Children Specialist Hospital, Centre Igboro',
    type: 'Specialist Hospital',
    address: 'Princess Road, Centre Igboro, Balogun Fulani Ward, Ilorin',
    lga: 'Ilorin South',
    state: 'Kwara',
    phone: '+234 805 930 0490',
    altPhones: ['+234 803 390 6912', '+234 803 342 9975'],
    email: 'kwchildrenhospital@gmail.com',
    emergencyUnit: true,
    hours: 'Open 24 Hours (Daily)',
    services: [
      'Specialist Paediatrics',
      'Paediatric Emergency Care',
      'Child Outpatient Clinics',
      'Children Inpatient Wards',
      'Routine Immunisation',
      'Medical Oxygen & Basic Lab',
    ],
    latitude: 8.4932,
    longitude: 4.5572,
  },
  {
    id: 'ctr-olanrewaju',
    name: 'Olanrewaju Hospital, Ilorin',
    type: 'Private Hospital',
    address: '5 Oro Ago Close, Off Lajorin Street, Sabo-Oke, Ilorin',
    lga: 'Ilorin South',
    state: 'Kwara',
    phone: '+234 814 122 3779',
    email: 'olanrewajuhospital@yahoo.com',
    emergencyUnit: true,
    hours: 'Open 24 Hours (Daily)',
    services: [
      '24-Hour Emergency Care',
      'Adult & Family Medicine',
      'Obstetrics & Gynaecology',
      'Neonatal & Fertility / IVF Care',
      'Surgical Services',
      'Laboratory Diagnostics',
      'Ultrasound & Radiology',
      'Vaccinations & Screenings',
    ],
    latitude: 8.4814,
    longitude: 4.5739,
  },
  {
    id: 'ctr-garinalimi',
    name: 'Garin Alimi Hospital, Ilorin',
    type: 'Private Hospital',
    address: '283 Umaru Saro Road, Garin Alimi, Ilorin',
    lga: 'Ilorin West',
    state: 'Kwara',
    phone: '+234 803 576 5037',
    altPhones: ['+234 813 334 8106'],
    emergencyUnit: true,
    hours: 'Open 24 Hours (Daily)',
    services: [
      'General Medical Care',
      'Maternity & Obstetrics',
      'Paediatrics',
      'Outpatient Consultations',
      'Laboratory Services',
    ],
    latitude: 8.4781,
    longitude: 4.5364,
  },
  {
    id: 'ctr-offa',
    name: 'General Hospital, Offa',
    type: 'General Hospital',
    address: '1 Atan-Oba Road, Off Ibrahim Taiwo Road, Offa',
    lga: 'Offa',
    state: 'Kwara',
    phone: '+234 911 510 9191',
    altPhones: ['+234 805 930 9551', '+234 703 131 5313'],
    emergencyUnit: true,
    hours: 'Open 24 Hours (Daily)',
    services: [
      'Accident & Emergency Unit',
      'General Consultations',
      'Maternity & Antenatal Care',
      'Basic Surgery',
      'Laboratory Diagnostics',
      'Inpatient Care',
    ],
    latitude: 8.1491,
    longitude: 4.7208,
  },
  {
    id: 'ctr-omuaran',
    name: 'General Hospital, Omu-Aran',
    type: 'General Hospital',
    address: '65 Daniel Bamigboye Road, Omu-Aran',
    lga: 'Irepodun',
    state: 'Kwara',
    phone: '+234 803 046 3970',
    altPhones: ['+234 806 920 3965'],
    emergencyUnit: true,
    hours: 'Open 24 Hours (Daily)',
    services: [
      'Emergency & Trauma Response',
      'Outpatient & Inpatient Care',
      'Maternity & Reproductive Health',
      'Child Health Services',
      'Laboratory & Pharmacy',
    ],
    latitude: 8.1386,
    longitude: 5.1026,
  },
  {
    id: 'ctr-olalomi',
    name: 'Olalomi Hospital, Offa',
    type: 'Private Hospital',
    address: 'Ira Road, Olalomi Area, Behind Moremi High School, Offa',
    lga: 'Offa',
    state: 'Kwara',
    phone: '+234 805 582 4046',
    altPhones: ['+234 803 070 6602', '+234 703 894 7840'],
    emergencyUnit: true,
    hours: 'Open 24 Hours (Daily)',
    services: [
      'Emergency Medical Care',
      'Primary & Secondary Care',
      'General Consultations',
      'Outpatient & Inpatient Wards',
    ],
    latitude: 8.1432,
    longitude: 4.7161,
  },
  {
    id: 'ctr-lafiagi',
    name: 'General Hospital, Lafiagi',
    type: 'General Hospital',
    address: 'Beside Local Government Secretariat, Lafiagi',
    lga: 'Edu',
    state: 'Kwara',
    phone: '+234 806 235 4983',
    altPhones: ['+234 902 043 6488'],
    emergencyUnit: true,
    hours: 'Open 24 Hours (Daily)',
    services: [
      'Emergency Care',
      'General Medicine',
      'Maternity & Antenatal Care',
      'Laboratory Diagnostics',
      'Inpatient Admissions',
    ],
    latitude: 8.8531,
    longitude: 5.4164,
  },
  {
    id: 'ctr-kaiama',
    name: 'General Hospital, Kaiama',
    type: 'General Hospital',
    address: 'Along Kanikoko Road, Kaiama',
    lga: 'Kaiama',
    state: 'Kwara',
    phone: '+234 903 570 5562',
    email: 'ghkaiama2018@gmail.com',
    emergencyUnit: true,
    hours: 'Open 24 Hours (Daily)',
    services: [
      'General Outpatient & Inpatient Care',
      'Emergency Care',
      'Maternity Services',
      'Basic Laboratory & Pharmacy',
    ],
    latitude: 9.6053,
    longitude: 3.941,
  },
];

export const SAMPLE_HEALTHCARE_CENTRES = HEALTHCARE_CENTRES;
