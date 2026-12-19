import { AppLanguage, RecordCategory } from '../types/models';

export interface UiCopy {
  nav: {
    dashboard: string;
    vault: string;
    explain: string;
    assistant: string;
    qrCard: string;
    centres: string;
    emergency: string;
    profile: string;
    workerOverview: string;
    workerScanner: string;
    workerPatients: string;
    workerLogs: string;
    signOut: string;
    switchToWorker: string;
    switchToPatient: string;
    uploadReportBtn: string;
    scanQrBtn: string;
    homeShort: string;
    vaultShort: string;
    qrShort: string;
    assistantShort: string;
    overviewShort: string;
    scanShort: string;
    patientsShort: string;
    logsShort: string;
  };
  disclaimers: {
    medical: string;
    emergency: string;
    demoStorage: string;
    sampleDirectory: string;
  };
  categories: Record<RecordCategory, string>;
  statuses: {
    verified: string;
    awaitingApproval: string;
    unanalysed: string;
    all: string;
    noneRecorded: string;
    notSet: string;
    upcoming: string;
  };
  greeting: {
    welcome: string;
    subtitle: string;
  };
  actions: {
    uploadReport: string;
    viewRecords: string;
    explainReport: string;
    viewQrCard: string;
    findCentres: string;
    emergencyHelp: string;
    scanQr: string;
    searchPatients: string;
    cancel: string;
    save: string;
    close: string;
    delete: string;
    retry: string;
    openOriginal: string;
    readAiSummary: string;
    explain: string;
    downloadOriginal: string;
    printCard: string;
    downloadPng: string;
    copy: string;
    copied: string;
    edit: string;
    add: string;
    send: string;
    clearChat: string;
  };
  dashboard: {
    vitalSpringsId: string;
    profileCompletion: string;
    allDetailsRecorded: string;
    qrReadyTitle: string;
    qrCardHeading: string;
    openFullCard: string;
    bloodGroup: string;
    storedRecords: string;
    verifiedByYou: string;
    awaitingReview: string;
    upcomingVisits: string;
    quickActions: string;
    recentReports: string;
    openVault: string;
    noReportsYet: string;
    emergencyInfo: string;
    allergies: string;
    conditions: string;
    medications: string;
    emergencyContact: string;
    upcomingAppointments: string;
    noAppointments: string;
    assistantPromptTitle: string;
    assistantPromptBody: string;
    openAssistant: string;
  };
  vault: {
    intro: string;
    closeUploader: string;
    uploadHeading: string;
    dropHint: string;
    storedHint: string;
    reportTitle: string;
    category: string;
    reportDate: string;
    facilityName: string;
    saveToVault: string;
    saving: string;
    searchPlaceholder: string;
    cardsView: string;
    timelineView: string;
    noMatches: string;
    deleteConfirmTitle: string;
    deleteConfirmBody: string;
  };
  modal: {
    originalDocTab: string;
    aiTab: string;
    reanalyse: string;
    explainWithAi: string;
    preservedNotice: string;
    analysingText: string;
    analysingSub: string;
    aiUnavailable: string;
    noAiYet: string;
    noAiYetBody: string;
    translateBtn: string;
    translating: string;
    showOriginal: string;
    showTranslated: string;
    translatedBanner: string;
    sections: {
      about: string;
      keyFindings: string;
      abnormalValues: string;
      termsExplained: string;
      generalMeaning: string;
      questionsForDoctor: string;
      requiringReview: string;
      missingOrUnclear: string;
    };
    table: {
      test: string;
      reportedValue: string;
      refRange: string;
      flag: string;
    };
    reviewHeading: string;
    reviewSub: string;
    approveBtn: string;
    updateApprovedBtn: string;
    approvedPrefix: string;
  };
  explainer: {
    uploadHeading: string;
    uploadBody: string;
    selectLabel: string;
    pickExisting: string;
    readyToAnalyse: string;
    openExplanation: string;
    analyseAndExplain: string;
    noSavedRecords: string;
  };
  assistant: {
    title: string;
    welcome: string;
    connectedPrefix: string;
    recordsWord: string;
    thinking: string;
    starterHeading: string;
    starters: string[];
    inputPlaceholder: string;
    retryMessage: string;
  };
  qrCard: {
    cardSubtitle: string;
    scanInstruction: string;
    heading: string;
    body: string;
    privacyTitle: string;
    privacyBody: string;
    linkTitle: string;
    openLinkBtn: string;
  };
  scanner: {
    heading: string;
    subtitle: string;
    startCamera: string;
    stopCamera: string;
    cameraInactive: string;
    uploadQrImage: string;
    manualPlaceholder: string;
    lookupBtn: string;
    simulateHeading: string;
    simulateSub: string;
    confirmTitle: string;
    reasonLabel: string;
    confirmBody: string;
    openProfileBtn: string;
  };
  emergency: {
    heading: string;
    nationalEmergency: string;
    policeFire: string;
    noDispatchNote: string;
    contactTitle: string;
    showQrTitle: string;
    showQrBody: string;
    guidanceTitle: string;
    guidanceItems: string[];
    findCentresBtn: string;
  };
  centres: {
    searchPlaceholder: string;
    useLocation: string;
    emergencyUnitOnly: string;
    openDirections: string;
    call: string;
    noResults: string;
  };
  profile: {
    personalDetails: string;
    fullName: string;
    dob: string;
    gender: string;
    phone: string;
    email: string;
    state: string;
    lga: string;
    address: string;
    clinicalSummary: string;
    bloodGroup: string;
    genotype: string;
    allergiesLabel: string;
    conditionsLabel: string;
    medicationsLabel: string;
    emergencyContact: string;
    saveChanges: string;
    savedMessage: string;
  };
  worker: {
    overviewTitle: string;
    demoPatients: string;
    totalRecords: string;
    allergyAlerts: string;
    accessEvents: string;
    registryTitle: string;
    registrySub: string;
    searchPlaceholder: string;
    openProfile: string;
    recentlyAccessed: string;
    viewFullLog: string;
    backToWorkspace: string;
    missingInfoTitle: string;
    availableRecords: string;
  };
  qrGate: {
    heading: string;
    subtitle: string;
    openAsClinician: string;
    openAsPatient: string;
    backToApp: string;
    privacyNote: string;
  };
  auth: {
    heroTitle: string;
    heroBody: string;
    signInTab: string;
    registerTab: string;
    signInHeading: string;
    signInSub: string;
    emailLabel: string;
    passwordLabel: string;
    signInBtn: string;
    quickDemoLabel: string;
    workerDemoTitle: string;
    workerDemoSub: string;
    registerHeading: string;
    registerSub: string;
    registerBtn: string;
  };
  labels: {
    demoData: string;
    language: string;
    sample: string;
  };
}

export const LANGUAGE_OPTIONS: { code: AppLanguage; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'yo', label: 'Yorùbá' },
  { code: 'ha', label: 'Hausa' },
  { code: 'nup', label: 'Nupe' },
  { code: 'bba', label: 'Baatonum (Bariba)' },
  { code: 'bqc', label: 'Bokobaru' },
  { code: 'ff', label: 'Fulfulde (Fulani)' },
];

export const UI_COPY: Record<AppLanguage, UiCopy> = {
  en: {
    nav: {
      dashboard: 'Dashboard',
      vault: 'Health Vault',
      explain: 'Explain Report',
      assistant: 'Vitality',
      qrCard: 'QR Health Card',
      centres: 'Find Centres',
      emergency: 'Emergency Help',
      profile: 'My Profile',
      workerOverview: 'Clinical Overview',
      workerScanner: 'QR Scanner',
      workerPatients: 'Patient Search',
      workerLogs: 'Access Log',
      signOut: 'Sign Out',
      switchToWorker: 'Switch to Clinician Demo',
      switchToPatient: 'Switch to Patient Demo',
      uploadReportBtn: 'Upload Report',
      scanQrBtn: 'Scan QR',
      homeShort: 'Home',
      vaultShort: 'Vault',
      qrShort: 'QR Card',
      assistantShort: 'Vitality',
      overviewShort: 'Overview',
      scanShort: 'Scan QR',
      patientsShort: 'Patients',
      logsShort: 'Logs',
    },
    disclaimers: {
      medical:
        'Vitality helps you understand medical information, manage medication and appointment reminders, and flags urgent symptoms for referral. It does not replace professional medical advice, diagnosis or treatment. Always consult a qualified healthcare professional.',
      emergency:
        'In an emergency, seek immediate medical assistance. VitalSprings is an information-access tool and must never delay emergency treatment.',
      demoStorage: 'Demo local browser storage · not production clinical storage.',
      sampleDirectory:
        'Verified Kwara State Healthcare Directory: Hospital names, addresses, phone numbers, and services are compiled from public Kwara State health records. Confirm clinic hours before non-emergency visits.',
    },
    categories: {
      'Laboratory Results': 'Laboratory Results',
      Prescriptions: 'Prescriptions',
      'Medical Reports': 'Medical Reports',
      'Scan and Imaging Reports': 'Scan and Imaging Reports',
      'Discharge Summaries': 'Discharge Summaries',
      'Other Medical Documents': 'Other Medical Documents',
    },
    statuses: {
      verified: 'Verified by patient',
      awaitingApproval: 'AI-extracted · Awaiting approval',
      unanalysed: 'Original uploaded · Not yet explained',
      all: 'All',
      noneRecorded: 'None recorded',
      notSet: 'Not set',
      upcoming: 'Upcoming',
    },
    greeting: {
      welcome: 'Welcome back',
      subtitle: 'Your organised digital health repository and emergency identity.',
    },
    actions: {
      uploadReport: 'Upload Medical Report',
      viewRecords: 'View My Health Records',
      explainReport: 'Explain My Medical Report',
      viewQrCard: 'View My QR Health Card',
      findCentres: 'Find Healthcare Centres',
      emergencyHelp: 'Emergency Assistance',
      scanQr: 'Scan Patient QR',
      searchPatients: 'Search Patients',
      cancel: 'Cancel',
      save: 'Save',
      close: 'Close',
      delete: 'Delete',
      retry: 'Retry',
      openOriginal: 'View Original',
      readAiSummary: 'Read AI Summary',
      explain: 'Explain',
      downloadOriginal: 'Download Original',
      printCard: 'Print Card',
      downloadPng: 'Download PNG Card',
      copy: 'Copy',
      copied: 'Copied',
      edit: 'Edit',
      add: 'Add',
      send: 'Send',
      clearChat: 'Clear chat',
    },
    dashboard: {
      vitalSpringsId: 'VitalSprings ID',
      profileCompletion: 'Profile completion',
      allDetailsRecorded: 'All core emergency details recorded.',
      qrReadyTitle: 'Ready for authorised emergency scan',
      qrCardHeading: 'Emergency QR Health Card',
      openFullCard: 'Open Full Card',
      bloodGroup: 'Blood Group',
      storedRecords: 'Stored records',
      verifiedByYou: 'Verified by you',
      awaitingReview: 'Awaiting review',
      upcomingVisits: 'Upcoming visits',
      quickActions: 'Quick actions',
      recentReports: 'Recent medical reports',
      openVault: 'Open Health Vault',
      noReportsYet: 'No medical reports yet',
      emergencyInfo: 'Emergency information',
      allergies: 'Known allergies',
      conditions: 'Conditions',
      medications: 'Medications',
      emergencyContact: 'Emergency contact',
      upcomingAppointments: 'Upcoming appointments',
      noAppointments: 'No upcoming appointments scheduled. Click Add to track a follow-up visit.',
      assistantPromptTitle: 'Need drug reminders or help understanding a lab report?',
      assistantPromptBody:
        'Ask Vitality to explain unfamiliar terms, track medication and appointment reminders, summarise your Vault, or refer you to a real hospital when symptoms are serious.',
      openAssistant: 'Chat with Vitality',
    },
    vault: {
      intro:
        'Store PDFs, scans, and prescriptions in one organised archive. Original files are always preserved alongside optional AI explanations.',
      closeUploader: 'Close Uploader',
      uploadHeading: 'Upload a medical document',
      dropHint: 'Drop your report here, or click to select a file',
      storedHint: 'Stored locally in your browser (demo persistence) — original file preserved',
      reportTitle: 'Report title *',
      category: 'Category *',
      reportDate: 'Report date',
      facilityName: 'Hospital / Laboratory name (optional)',
      saveToVault: 'Save to Health Vault',
      saving: 'Saving...',
      searchPlaceholder: 'Search by title, facility, category, or filename...',
      cardsView: 'Cards',
      timelineView: 'Timeline',
      noMatches: 'No matching medical records found',
      deleteConfirmTitle: 'Delete this medical record?',
      deleteConfirmBody: 'This report and its stored original file will be removed permanently.',
    },
    modal: {
      originalDocTab: 'Original Document',
      aiTab: 'AI Explanation & Review',
      reanalyse: 'Re-analyse with AI',
      explainWithAi: 'Explain with Gemini AI',
      preservedNotice:
        'VitalSprings always keeps your original medical document intact. Translations and AI explanations are stored separately and never replace your source record.',
      analysingText: 'Analysing report with Gemini AI...',
      analysingSub: 'Reading terms, test values, and reference ranges in your selected language.',
      aiUnavailable: 'AI explanation unavailable',
      noAiYet: 'No AI explanation generated yet',
      noAiYetBody:
        'Run Vitality AI to translate unfamiliar terms, highlight abnormal flags reported by the lab, and extract details for your review.',
      translateBtn: 'Translate Report Text',
      translating: 'Translating...',
      showOriginal: 'Show Original',
      showTranslated: 'Show Translation',
      translatedBanner: 'Translated view (original source record remains untouched)',
      sections: {
        about: 'What this report is about',
        keyFindings: 'Key findings',
        abnormalValues: 'Values marked high or low by the report',
        termsExplained: 'Important medical terms explained',
        generalMeaning: 'What these findings generally mean',
        questionsForDoctor: 'Questions to ask your doctor',
        requiringReview: 'Information requiring professional review',
        missingOrUnclear: 'Missing or unclear details',
      },
      table: {
        test: 'Test',
        reportedValue: 'Reported Value',
        refRange: 'Ref. Range',
        flag: 'Flag',
      },
      reviewHeading: 'Review extracted information before saving to profile',
      reviewSub:
        'Edit anything inaccurate. Approved items sync into your VitalSprings emergency profile.',
      approveBtn: 'Approve & Add to My Health Profile',
      updateApprovedBtn: 'Update Approved Profile Information',
      approvedPrefix: 'Approved',
    },
    explainer: {
      uploadHeading: 'Upload a new report to explain',
      uploadBody:
        'VitalSprings saves your original document first, then uses Gemini AI to explain key findings, medical terms, and abnormal values in your selected language.',
      selectLabel: 'Select medical document (PDF, JPG, PNG, WebP, TXT)',
      pickExisting: 'Or explain a record already in your Health Vault',
      readyToAnalyse: 'Ready to analyse',
      openExplanation: 'Open Explanation',
      analyseAndExplain: 'Analyse & Explain',
      noSavedRecords: 'No saved records yet. Upload one above to begin.',
    },
    assistant: {
      title: 'Vitality',
      welcome:
        "Hello! I'm Vitality, your VitalSprings health assistant. I can explain your lab reports, remind you about your medications and upcoming appointments, and guide you to a nearby Kwara State hospital or doctor when symptoms look serious. How can I help today?",
      connectedPrefix: 'Connected to your profile',
      recordsWord: 'stored records',
      thinking: 'Thinking...',
      starterHeading: 'Helpful prompts to try',
      starters: [
        'Summarise what is currently in my Health Vault',
        'What does HbA1c or PCV measure in simple words?',
        'Help me prepare 4 questions for my next doctor visit',
        'How does my emergency QR health card protect my privacy?',
      ],
      inputPlaceholder: 'Ask about medical terms, your reports, or preparing for an appointment...',
      retryMessage: 'Retry message',
    },
    qrCard: {
      cardSubtitle: 'Emergency Health Identification Card',
      scanInstruction:
        'Scan this QR code with any phone camera to open the patient’s VitalSprings emergency profile link.',
      heading: 'Carry your card or save it to your phone',
      body: 'Keep a printed copy in your wallet or save the PNG card on your phone. Scanning the QR opens this profile link directly so authorised clinicians can access allergies, conditions, medications, and emergency contacts quickly.',
      privacyTitle: 'Direct profile link & privacy',
      privacyBody:
        'Your QR code encodes a direct VitalSprings link containing only the non-sensitive lookup token below — never your medical records inside the barcode itself.',
      linkTitle: 'QR profile link',
      openLinkBtn: 'Test Scanned Profile Link',
    },
    scanner: {
      heading: 'Emergency QR scanner',
      subtitle:
        'Scan a patient’s VitalSprings QR card with your camera, upload the card image, or open a linked demo profile.',
      startCamera: 'Start Camera',
      stopCamera: 'Stop Camera',
      cameraInactive: 'Camera preview inactive. Start camera or upload a QR image.',
      uploadQrImage: 'Upload QR Card Image',
      manualPlaceholder: 'Or enter VitalSprings ID / token...',
      lookupBtn: 'Lookup',
      simulateHeading: 'Simulate demo QR scan',
      simulateSub:
        'Select a fictional patient card to demonstrate authorised emergency retrieval without a physical camera.',
      confirmTitle: 'Confirm authorised emergency access',
      reasonLabel: 'Reason for accessing emergency profile (logged)',
      confirmBody:
        'This demo access event will be recorded with your clinician ID, timestamp, and reason.',
      openProfileBtn: 'Open Emergency Profile',
    },
    emergency: {
      heading: 'In a life-threatening emergency, seek help immediately',
      nationalEmergency: 'Nigeria National Emergency',
      policeFire: 'Nigeria Police / Fire / Rescue',
      noDispatchNote:
        'VitalSprings does not dispatch ambulances or connect directly to emergency call centres. Calling the numbers above uses your phone’s own dialler.',
      contactTitle: 'Your emergency contact',
      showQrTitle: 'Show your QR health card',
      showQrBody: 'Let an authorised clinician scan your card to view allergies, blood group, and medications quickly.',
      guidanceTitle: 'While getting medical help',
      guidanceItems: [
        'Stay calm and call 112 or ask someone nearby to take the person to the closest hospital emergency unit.',
        'Do not delay transport to search for digital records — treatment comes first.',
        'Keep the VitalSprings QR Health Card ready for the hospital triage team upon arrival.',
        'Tell clinicians immediately about any severe allergies recorded on your profile.',
      ],
      findCentresBtn: 'Find Sample Healthcare Centres in Ilorin',
    },
    centres: {
      searchPlaceholder: 'Search hospital name, Tanke, GRA, service...',
      useLocation: 'Use My Location',
      emergencyUnitOnly: 'Emergency unit listed',
      openDirections: 'Open Directions',
      call: 'Call',
      noResults: 'No sample healthcare centres match your search filter.',
    },
    profile: {
      personalDetails: 'Personal details',
      fullName: 'Full name',
      dob: 'Date of birth',
      gender: 'Gender',
      phone: 'Phone number',
      email: 'Email',
      state: 'State',
      lga: 'LGA',
      address: 'Residential address',
      clinicalSummary: 'Emergency & clinical summary',
      bloodGroup: 'Blood group',
      genotype: 'Genotype (optional)',
      allergiesLabel: 'Known allergies (comma-separated)',
      conditionsLabel: 'Existing medical conditions (comma-separated)',
      medicationsLabel: 'Current medications (comma-separated)',
      emergencyContact: 'Emergency contact',
      saveChanges: 'Save Profile Changes',
      savedMessage: 'Profile updated and synced to your emergency QR view.',
    },
    worker: {
      overviewTitle: 'Clinical Overview',
      demoPatients: 'Demo patients',
      totalRecords: 'Total records',
      allergyAlerts: 'Allergy alerts',
      accessEvents: 'Access events logged',
      registryTitle: 'Patient registry (demo records)',
      registrySub: 'Search by name, VitalSprings ID, phone number, or Kwara LGA.',
      searchPlaceholder: 'Search patients...',
      openProfile: 'Open Profile',
      recentlyAccessed: 'Recently accessed profiles',
      viewFullLog: 'View full log',
      backToWorkspace: 'Back to clinical workspace',
      missingInfoTitle: 'Missing or incomplete information indicators',
      availableRecords: 'Available medical records',
    },
    qrGate: {
      heading: 'VitalSprings QR Profile Link',
      subtitle: 'This QR code links directly to the patient profile below.',
      openAsClinician: 'Open Authorised Emergency Profile (Clinician Demo)',
      openAsPatient: 'Sign In as This Patient (Demo)',
      backToApp: 'Go to VitalSprings Home',
      privacyNote:
        'Only a non-sensitive lookup token was included in this link. Access to the emergency profile is logged.',
    },
    auth: {
      heroTitle: 'Your medical history, clear and ready when seconds matter.',
      heroBody:
        'VitalSprings keeps laboratory results, prescriptions, allergies, and emergency contacts in one calm digital repository built for Nigeria — starting in Kwara State.',
      signInTab: 'Sign In',
      registerTab: 'Create Patient Account',
      signInHeading: 'Sign in to VitalSprings',
      signInSub:
        'Access your patient health vault or explore the demo using a fictional Kwara State profile.',
      emailLabel: 'Email address',
      passwordLabel: 'Password',
      signInBtn: 'Sign In',
      quickDemoLabel: 'Quick demo access (fictional Kwara State records)',
      workerDemoTitle: 'Healthcare Worker Demo Access',
      workerDemoSub: 'Dr. Sadiq Bello · Emergency QR scanner & clinical records view',
      registerHeading: 'Create your VitalSprings profile',
      registerSub:
        'You will receive a unique VitalSprings ID and scannable emergency QR health card right away.',
      registerBtn: 'Create Account & Generate QR Card',
    },
    labels: {
      demoData: 'Demo local storage',
      language: 'Language',
      sample: 'Sample',
    },
  },

  yo: {
    nav: {
      dashboard: 'Àkójọpọ̀',
      vault: 'Àpò Ìlera',
      explain: 'Ṣàlàyé Àbájáde',
      assistant: 'Vitality',
      qrCard: 'Káàdì QR Ìlera',
      centres: 'Wá Ilé-Ìwòsàn',
      emergency: 'Ìrànlọ́wọ́ Pàjáwìrì',
      profile: 'Àkọsílẹ̀ Mi',
      workerOverview: 'Ìwòyè Dókítà',
      workerScanner: 'Àyẹ̀wò QR',
      workerPatients: 'Wá Aláìsàn',
      workerLogs: 'Àkọsílẹ̀ Ìwọlé',
      signOut: 'Jáde',
      switchToWorker: 'Yí padà sí Dókítà (Demo)',
      switchToPatient: 'Yí padà sí Aláìsàn (Demo)',
      uploadReportBtn: 'Gbe Àbájáde Sókè',
      scanQrBtn: 'Ṣàyẹ̀wò QR',
      homeShort: 'Ilé',
      vaultShort: 'Àpò',
      qrShort: 'QR Mi',
      assistantShort: 'Vitality',
      overviewShort: 'Ìwòyè',
      scanShort: 'QR',
      patientsShort: 'Aláìsàn',
      logsShort: 'Ìwọlé',
    },
    disclaimers: {
      medical:
        'Vitality ń ràn ọ́ lọ́wọ́ láti lóye àwọn ìsọfúnni ìlera, rán ọ́ létí oògùn àti ìpàdé ilé-ìwòsàn rẹ. Kò rọ́pò ìmọ̀ràn, àyẹ̀wò, tàbí ìtọ́jú dókítà. Máa bá onímọ̀ ìlera tí ó péye sọ̀rọ̀ nígbà gbogbo.',
      emergency:
        'Ní àkókò pàjáwìrì, wá ìtọ́jú ìlera lẹ́sẹ̀kẹsẹ̀. VitalSprings jẹ́ irinṣẹ́ ìsọfúnni nìkan, kò gbọ́dọ̀ dá ìtọ́jú pàjáwìrì dúró.',
      demoStorage: 'Ìpamọ́ àyẹ̀wò lórí ayélujára (demo) · kì í ṣe ìpamọ́ ilé-ìwòsàn gidi.',
      sampleDirectory:
        'Àkójọ Ilé-Ìwòsàn Ìpínlẹ̀ Kwara: Àwọn orúkọ ilé-ìwòsàn, àdírẹ́sì, nọ́mbà fóònù gidi àti iṣẹ́ tí wọ́n ń ṣe ní ìpínlẹ̀ Kwara. Jọ̀wọ́ pe fóònù láti jẹ́rìí àkókò ìpàdé.',
    },
    categories: {
      'Laboratory Results': 'Àbájáde Àyẹ̀wò Ẹ̀jẹ̀ / Laabu',
      Prescriptions: 'Ìwé Oògùn',
      'Medical Reports': 'Ìròyìn Ìlera',
      'Scan and Imaging Reports': 'Àbájáde Síkaànù àti Àwòrán',
      'Discharge Summaries': 'Àkọsílẹ̀ Ìjáde Ilé-Ìwòsàn',
      'Other Medical Documents': 'Àwọn Ìwé Ìlera Mìíràn',
    },
    statuses: {
      verified: 'Aláìsàn ti fọwọ́ sí i',
      awaitingApproval: 'AI ti fà á jáde · Ń dúró de ìfọwọ́sí',
      unanalysed: 'Ìwé ìbẹ̀rẹ̀ · A kò tíì ṣàlàyé rẹ̀',
      all: 'Gbogbo rẹ̀',
      noneRecorded: 'Kò sí àkọsílẹ̀',
      notSet: 'A kò tíì fi sí i',
      upcoming: 'Tó ń bọ̀',
    },
    greeting: {
      welcome: 'Ẹ káàbọ̀',
      subtitle: 'Àkọsílẹ̀ ìlera rẹ tí a ṣètò àti káàdì ìdánimọ̀ fún pàjáwìrì.',
    },
    actions: {
      uploadReport: 'Gbe Àbájáde Sókè',
      viewRecords: 'Wo Àkọsílẹ̀ Ìlera Mi',
      explainReport: 'Ṣàlàyé Àbájáde Mi',
      viewQrCard: 'Wo Káàdì QR Mi',
      findCentres: 'Wá Ilé-Ìwòsàn',
      emergencyHelp: 'Ìrànlọ́wọ́ Pàjáwìrì',
      scanQr: 'Ṣàyẹ̀wò QR Aláìsàn',
      searchPatients: 'Wá Aláìsàn',
      cancel: 'Fagilé',
      save: 'Fipamọ́',
      close: 'Tì í',
      delete: 'Pa rẹ́',
      retry: 'Gbìyànjú lẹ́ẹ̀kan sí i',
      openOriginal: 'Wo Ìwé Gidi',
      readAiSummary: 'Ka Àlàyé AI',
      explain: 'Ṣàlàyé',
      downloadOriginal: 'Gba Ìwé Gidi Kalẹ̀',
      printCard: 'Tẹ Káàdì Jáde',
      downloadPng: 'Gba Káàdì PNG',
      copy: 'Dà kọ',
      copied: 'A ti dà kọ',
      edit: 'Ṣàtúnṣe',
      add: 'Fi kún',
      send: 'Firánṣẹ́',
      clearChat: 'Nu ìjíròrò',
    },
    dashboard: {
      vitalSpringsId: 'Nọ́mbà VitalSprings',
      profileCompletion: 'Ìparí àkọsílẹ̀ rẹ',
      allDetailsRecorded: 'A ti kọ gbogbo àlàyé pàjáwìrì pàtàkì sílẹ̀.',
      qrReadyTitle: 'Ó ti ṣetán fún àyẹ̀wò pàjáwìrì',
      qrCardHeading: 'Káàdì QR Ìlera Pàjáwìrì',
      openFullCard: 'Ṣí Káàdì Kíkún',
      bloodGroup: 'Irú Ẹ̀jẹ̀',
      storedRecords: 'Àwọn àkọsílẹ̀',
      verifiedByYou: 'Èyí tí o fọwọ́ sí',
      awaitingReview: 'Ń dúró de àyẹ̀wò',
      upcomingVisits: 'Ìbẹ̀wò tó ń bọ̀',
      quickActions: 'Ìgbésẹ̀ kíákíá',
      recentReports: 'Àwọn àbájáde laabu àti ìlera lọ́wọ́lọ́wọ́',
      openVault: 'Ṣí Àpò Ìlera',
      noReportsYet: 'Kò sí àbájáde ìlera síbẹ̀',
      emergencyInfo: 'Ìsọfúnni pàjáwìrì',
      allergies: 'Àwọn àléjì',
      conditions: 'Àìsàn tó wà',
      medications: 'Oògùn lọ́wọ́lọ́wọ́',
      emergencyContact: 'Olùbáṣepọ̀ pàjáwìrì',
      upcomingAppointments: 'Ìpàdé ilé-ìwòsàn tó ń bọ̀',
      noAppointments: 'Kò sí ìpàdé tó ń bọ̀. Tẹ Fi kún láti ṣètò ìbẹ̀wò.',
      assistantPromptTitle: 'Ṣé o nílò ìránnilétí oògùn tàbí àlàyé lórí àbájáde laabu?',
      assistantPromptBody:
        'Beere lọ́wọ́ Vitality láti ṣàlàyé ọ̀rọ̀ ìṣègùn, rán ọ́ létí oògùn àti ìbẹ̀wò rẹ, tàbí tọ́ka rẹ sí ilé-ìwòsàn gidi nígbà tó bá le.',
      openAssistant: 'Bá Vitality Sọ̀rọ̀',
    },
    vault: {
      intro:
        'Fipamọ́ PDF, àwòrán àbájáde laabu, àti ìwé oògùn sí ibì kan. Ìwé ìbẹ̀rẹ̀ gidi máa ń wà ní ìpamọ́ nígbà gbogbo pẹ̀lú àlàyé AI.',
      closeUploader: 'Ti Apótí Ìgbesókè',
      uploadHeading: 'Gbe ìwé ìlera sókè',
      dropHint: 'Fi àbájáde rẹ síbí, tàbí tẹ̀ ibí láti yan fáìlì',
      storedHint: 'A fipamọ́ sórí ayélujára rẹ (demo) — ìwé ìbẹ̀rẹ̀ kò ní yí padà',
      reportTitle: 'Àkọlé ìròyìn *',
      category: 'Ìsọ̀rí *',
      reportDate: 'Ọjọ́ àbájáde',
      facilityName: 'Orúkọ ilé-ìwòsàn / laabu',
      saveToVault: 'Fipamọ́ sí Àpò Ìlera',
      saving: 'Ń fipamọ́...',
      searchPlaceholder: 'Wá nípa àkọlé, ilé-ìwòsàn, ìsọ̀rí, tàbí fáìlì...',
      cardsView: 'Káàdì',
      timelineView: 'Àkókò',
      noMatches: 'Kò sí àkọsílẹ̀ tó bá ìwá rẹ mu',
      deleteConfirmTitle: 'Pa àkọsílẹ̀ ìlera yìí rẹ́?',
      deleteConfirmBody: 'Àbájáde yìí àti fáìlì ìbẹ̀rẹ̀ rẹ̀ yóò parẹ́ patapata.',
    },
    modal: {
      originalDocTab: 'Ìwé Gidi (Original)',
      aiTab: 'Àlàyé AI & Àyẹ̀wò',
      reanalyse: 'Tún ṣe àyẹ̀wò pẹ̀lú AI',
      explainWithAi: 'Ṣàlàyé pẹ̀lú Gemini AI',
      preservedNotice:
        'VitalSprings máa ń pa ìwé ìlera gidi rẹ mọ́ ní àìyípadà. Ìtumọ̀ Yorùbá àti àlàyé AI wà ní ọ̀tọ̀, wọn kì í rọ́pò ìwé gidi rẹ.',
      analysingText: 'Ń ṣe àyẹ̀wò àbájáde pẹ̀lú Gemini AI...',
      analysingSub: 'Ń kà àwọn àbájáde àyẹ̀wò ní èdè Yorùbá tó ṣe kedere.',
      aiUnavailable: 'Àlàyé AI kò sí lọ́wọ́lọ́wọ́',
      noAiYet: 'A kò tíì ṣe àlàyé AI fún ìwé yìí',
      noAiYetBody:
        'Lo Vitality láti ṣàlàyé àwọn ọ̀rọ̀ ìṣègùn, ṣàfihàn iye tó ga tàbí tó kéré nínú àbájáde laabu, kí o sì ṣàyẹ̀wò wọn.',
      translateBtn: 'Túmọ̀ Àbájáde sí Yorùbá',
      translating: 'Ń túmọ̀...',
      showOriginal: 'Wo Ìwé Gidi (Gẹ̀ẹ́sì)',
      showTranslated: 'Wo Ìtumọ̀ Yorùbá',
      translatedBanner: 'Ìtumọ̀ èdè Yorùbá (ìwé ìbẹ̀rẹ̀ gidi ṣì wà ní àìyípadà)',
      sections: {
        about: 'Ohun tí àbájáde yìí dá lé lórí',
        keyFindings: 'Àwọn àkíyèsí pàtàkì',
        abnormalValues: 'Àwọn iye tó ga tàbí tó kéré nínú àbájáde',
        termsExplained: 'Àwọn ọ̀rọ̀ ìṣègùn pàtàkì tí a ṣàlàyé',
        generalMeaning: 'Ohun tí èyí túmọ̀ sí ní àkótán',
        questionsForDoctor: 'Àwọn ìbéèrè láti bi dókítà rẹ',
        requiringReview: 'Àwọn nǹkan tó nílò àyẹ̀wò dókítà',
        missingOrUnclear: 'Àwọn àlàyé tó ṣòro tàbí tó ṣẹ́ kù',
      },
      table: {
        test: 'Àyẹ̀wò',
        reportedValue: 'Iye Àbájáde',
        refRange: 'Ìwọ̀n Àìní',
        flag: 'Àmì',
      },
      reviewHeading: 'Ṣàyẹ̀wò àwọn àlàyé kí o tó fipamọ́ sí àkọsílẹ̀ rẹ',
      reviewSub:
        'Ṣàtúnṣe ohunkóhun tí kò péye. Àwọn tí o bá fọwọ́ sí yóò wọ àkọsílẹ̀ pàjáwìrì rẹ.',
      approveBtn: 'Fọwọ́ sí i & Fi kún Àkọsílẹ̀ Mi',
      updateApprovedBtn: 'Ṣe Àtúnṣe Àlàyé Tí Mo Fọwọ́ sí',
      approvedPrefix: 'A fọwọ́ sí i',
    },
    explainer: {
      uploadHeading: 'Gbe àbájáde tuntun sókè fún àlàyé',
      uploadBody:
        'VitalSprings yóò kọ́kọ́ pa ìwé gidi rẹ mọ́, lẹ́yìn náà Gemini AI yóò ṣàlàyé rẹ̀ ní èdè Yorùbá tó rọrùn.',
      selectLabel: 'Yan ìwé ìlera (PDF, JPG, PNG, WebP, TXT)',
      pickExisting: 'Tàbí ṣàlàyé àbájáde tó ti wà nínú Àpò Ìlera rẹ',
      readyToAnalyse: 'Ó ṣetán fún àlàyé',
      openExplanation: 'Ṣí Àlàyé',
      analyseAndExplain: 'Ṣàyẹ̀wò & Ṣàlàyé',
      noSavedRecords: 'Kò sí àkọsílẹ̀ síbẹ̀. Gbe ọ̀kan sókè lókè.',
    },
    assistant: {
      title: 'Vitality',
      welcome:
        'Ẹ káàbọ̀! Èmi ni Vitality, olùrànlọ́wọ́ ìlera rẹ ní VitalSprings. Mo lè ṣàlàyé àbájáde laabu rẹ, rán ọ́ létí oògùn àti ìpàdé rẹ, kí n sì tọ́ka rẹ sí ilé-ìwòsàn gidi ní Kwara nígbà tó bá pàtàkì. Kí ni o fẹ́ kí n ràn ọ́ lọ́wọ́ lónìí?',
      connectedPrefix: 'Ó so mọ́ àkọsílẹ̀ rẹ',
      recordsWord: 'àkọsílẹ̀',
      thinking: 'Ń ronú...',
      starterHeading: 'Àwọn ìbéèrè tí o lè dán wò',
      starters: [
        'Ṣe àkótán ohun tó wà nínú Àpò Ìlera mi',
        'Kí ni HbA1c tàbí PCV ń wọn ní èdè Yorùbá tó rọrùn?',
        'Ràn mí lọ́wọ́ láti mú ìbéèrè mẹ́rin sílẹ̀ fún dókítà mi',
        'Báwo ni káàdì QR pàjáwìrì mi ṣe ń dáàbò bo ìsọfúnni mi?',
      ],
      inputPlaceholder: 'Béèrè nípa àbájáde laabu, ọ̀rọ̀ ìṣègùn, tàbí ìbẹ̀wò ilé-ìwòsàn...',
      retryMessage: 'Tún ìránṣẹ́ fi',
    },
    qrCard: {
      cardSubtitle: 'Káàdì Ìdánimọ̀ Ìlera Pàjáwìrì',
      scanInstruction:
        'Ṣe sikanu káàdì QR yìí pẹ̀lú kámẹ́rà fóònù láti ṣí ojú-ewé àkọsílẹ̀ aláìsàn VitalSprings.',
      heading: 'Gbe káàdì rẹ dání tàbí fipamọ́ sórí fóònù',
      body: 'Fipamọ́ PNG rẹ̀ sórí fóònù rẹ tàbí tẹ̀ ẹ́ jáde. Bí wọ́n bá ṣe sikanu rẹ̀, yóò ṣí ìjápọ̀ àkọsílẹ̀ rẹ tààrà fún àwọn dókítà láti rí àléjì, oògùn, àti olùbáṣepọ̀ pàjáwìrì rẹ.',
      privacyTitle: 'Ìjápọ̀ tààrà & ààbò',
      privacyBody:
        'Káàdì QR rẹ ní àmì ìdánimọ̀ nìkan — kò gbé gbogbo àkọsílẹ̀ ìlera rẹ sínú àwòrán QR náà.',
      linkTitle: 'Ìjápọ̀ QR àkọsílẹ̀ rẹ',
      openLinkBtn: 'Dán Ìjápọ̀ Káàdì QR Wò',
    },
    scanner: {
      heading: 'Àyẹ̀wò QR Pàjáwìrì',
      subtitle:
        'Ṣe sikanu káàdì QR VitalSprings pẹ̀lú kámẹ́rà, gbe àwòrán káàdì sókè, tàbí tẹ nọ́mbà aláìsàn.',
      startCamera: 'Bẹ̀rẹ̀ Kámẹ́rà',
      stopCamera: 'Dá Kámẹ́rà Dúró',
      cameraInactive: 'Kámẹ́rà kò tíì ṣiṣẹ́. Bẹ̀rẹ̀ kámẹ́rà tàbí gbe àwòrán QR sókè.',
      uploadQrImage: 'Gbe Àwòrán Káàdì QR Sókè',
      manualPlaceholder: 'Tàbí kọ nọ́mbà VitalSprings / token...',
      lookupBtn: 'Wá',
      simulateHeading: 'Dán sikanu QR wò (demo)',
      simulateSub: 'Yan káàdì aláìsàn àpẹẹrẹ láti dán àyẹ̀wò pàjáwìrì wò láìlo kámẹ́rà.',
      confirmTitle: 'Fìdí ìwọlé pàjáwìrì múlẹ̀',
      reasonLabel: 'Ìdí tí o fi ń ṣí àkọsílẹ̀ pàjáwìrì (a kọ ọ́ sílẹ̀)',
      confirmBody: 'A ó fi àkókò àti ìdí ìwọlé rẹ pamọ́ sínú àkọsílẹ̀ ìwọlé.',
      openProfileBtn: 'Ṣí Àkọsílẹ̀ Pàjáwìrì',
    },
    emergency: {
      heading: 'Ní àkókò pàjáwìrì ẹ̀mí, wá ìrànlọ́wọ́ lẹ́sẹ̀kẹsẹ̀',
      nationalEmergency: 'Pàjáwìrì Orílẹ̀-èdè Nàìjíríà',
      policeFire: 'Ọlọ́pàá / Panápaná / Ìgbàlà',
      noDispatchNote:
        'VitalSprings kì í pe ọkọ̀ aláìsàn (ambulance) fúnra rẹ̀. Títẹ nọ́mbà lókè yóò lo fóònù rẹ tààrà.',
      contactTitle: 'Olùbáṣepọ̀ pàjáwìrì rẹ',
      showQrTitle: 'Fi káàdì QR ìlera rẹ hàn',
      showQrBody: 'Jẹ́ kí dókítà ṣe sikanu káàdì rẹ láti rí àléjì, irú ẹ̀jẹ̀, àti oògùn rẹ kíákíá.',
      guidanceTitle: 'Nígbà tí o bá ń wá ìtọ́jú',
      guidanceItems: [
        'Múra gírí, pe 112 tàbí bẹ ẹni tó wà nítòsí láti gbe aláìsàn lọ sí ilé-ìwòsàn tó sún mọ́ jù.',
        'Má ṣe dúró wá ìwé ayélujára kí o tó gbe aláìsàn lọ — ìtọ́jú ló ṣe pàtàkì jù.',
        'Mú káàdì QR VitalSprings rẹ sílẹ̀ fún àwọn dókítà nígbà tí ẹ bá dé ilé-ìwòsàn.',
        'Sọ fún dókítà lẹ́sẹ̀kẹsẹ̀ nípa àléjì tó bá wà lórí àkọsílẹ̀ rẹ.',
      ],
      findCentresBtn: 'Wá Ilé-Ìwòsàn Àpẹẹrẹ ní Ilorin',
    },
    centres: {
      searchPlaceholder: 'Wá orúkọ ilé-ìwòsàn, Tanke, GRA, iṣẹ́...',
      useLocation: 'Lo Ibùgbé Mi',
      emergencyUnitOnly: 'Ẹ̀ka pàjáwìrì wà',
      openDirections: 'Ṣí Ọ̀nà Ìtọ́ni',
      call: 'Pè',
      noResults: 'Kò sí ilé-ìwòsàn àpẹẹrẹ tó bá ìwá rẹ mu.',
    },
    profile: {
      personalDetails: 'Àlàyé ara ẹni',
      fullName: 'Orúkọ kíkún',
      dob: 'Ọjọ́ ìbí',
      gender: 'Akọ tàbí Abo',
      phone: 'Nọ́mbà fóònù',
      email: 'Ímeèlì',
      state: 'Ìpínlẹ̀',
      lga: 'Ìjọba Ìbílẹ̀ (LGA)',
      address: 'Àdírẹ́sì ilé',
      clinicalSummary: 'Àkótán ìlera & pàjáwìrì',
      bloodGroup: 'Irú ẹ̀jẹ̀',
      genotype: 'Genotype',
      allergiesLabel: 'Àwọn àléjì (pín pẹ̀lú kọ́mà)',
      conditionsLabel: 'Àwọn àìsàn tó wà (pín pẹ̀lú kọ́mà)',
      medicationsLabel: 'Oògùn tó ń lò (pín pẹ̀lú kọ́mà)',
      emergencyContact: 'Olùbáṣepọ̀ pàjáwìrì',
      saveChanges: 'Fipamọ́ Àwọn Àtúnṣe',
      savedMessage: 'A ti ṣe àtúnṣe àkọsílẹ̀ rẹ, ó sì ti wọ káàdì QR rẹ.',
    },
    worker: {
      overviewTitle: 'Ìwòyè Dókítà',
      demoPatients: 'Aláìsàn àpẹẹrẹ',
      totalRecords: 'Gbogbo àkọsílẹ̀',
      allergyAlerts: 'Ìkìlọ̀ àléjì',
      accessEvents: 'Ìwọlé tí a kọ sílẹ̀',
      registryTitle: 'Àkójọ àwọn aláìsàn (demo)',
      registrySub: 'Wá nípa orúkọ, nọ́mbà VitalSprings, fóònù, tàbí LGA.',
      searchPlaceholder: 'Wá aláìsàn...',
      openProfile: 'Ṣí Àkọsílẹ̀',
      recentlyAccessed: 'Àwọn àkọsílẹ̀ tí a ṣí lọ́wọ́lọ́wọ́',
      viewFullLog: 'Wo gbogbo àkọsílẹ̀ ìwọlé',
      backToWorkspace: 'Padà sí ibi iṣẹ́ dókítà',
      missingInfoTitle: 'Àlàyé tó ṣẹ́ kù tàbí tó kù síbẹ̀',
      availableRecords: 'Àwọn àkọsílẹ̀ ìlera tó wà',
    },
    qrGate: {
      heading: 'Ìjápọ̀ Káàdì QR VitalSprings',
      subtitle: 'Káàdì QR yìí darí tààrà sí àkọsílẹ̀ aláìsàn ìsàlẹ̀.',
      openAsClinician: 'Ṣí Àkọsílẹ̀ Pàjáwìrì (Dókítà Demo)',
      openAsPatient: 'Wọlé gẹ́gẹ́ bí Aláìsàn Yìí (Demo)',
      backToApp: 'Lọ sí Ojú-ewé Àkọ́kọ́',
      privacyNote:
        'Àmì ìdánimọ̀ nìkan ló wà nínú ìjápọ̀ yìí. A ó kọ ìwọlé sí àkọsílẹ̀ pàjáwìrì sílẹ̀.',
    },
    auth: {
      heroTitle: 'Ìtàn ìlera rẹ, tó ṣe kedere nígbà tí àkókò bá ṣe pàtàkì.',
      heroBody:
        'VitalSprings ń pa àbájáde laabu, ìwé oògùn, àléjì, àti olùbáṣepọ̀ pàjáwìrì mọ́ sí ibì kan fún Nàìjíríà — bẹ̀rẹ̀ láti Ìpínlẹ̀ Kwara.',
      signInTab: 'Wọlé',
      registerTab: 'Ṣẹ̀dá Àkọsílẹ̀ Aláìsàn',
      signInHeading: 'Wọlé sí VitalSprings',
      signInSub: 'Wọlé sí àpò ìlera rẹ tàbí dán àpẹẹrẹ Ìpínlẹ̀ Kwara wò.',
      emailLabel: 'Àdírẹ́sì ímeèlì',
      passwordLabel: 'Ọ̀rọ̀ aṣínà',
      signInBtn: 'Wọlé',
      quickDemoLabel: 'Ìwọlé àpẹẹrẹ kíákíá (Ìpínlẹ̀ Kwara)',
      workerDemoTitle: 'Ìwọlé Dókítà (Demo)',
      workerDemoSub: 'Dr. Sadiq Bello · Àyẹ̀wò QR pàjáwìrì & àkọsílẹ̀ aláìsàn',
      registerHeading: 'Ṣẹ̀dá àkọsílẹ̀ VitalSprings rẹ',
      registerSub: 'Ìwọ yóò gba nọ́mbà VitalSprings àti káàdì QR pàjáwìrì rẹ lẹ́sẹ̀kẹsẹ̀.',
      registerBtn: 'Ṣẹ̀dá Àkọsílẹ̀ & Káàdì QR',
    },
    labels: {
      demoData: 'Ìpamọ́ àyẹ̀wò (demo)',
      language: 'Èdè',
      sample: 'Àpẹẹrẹ',
    },
  },

  ha: {
    nav: {
      dashboard: 'Babban Shafi',
      vault: 'Ma’ajiyar Lafiya',
      explain: 'Bayyana Rahoto',
      assistant: 'Vitality',
      qrCard: 'Katin QR na Lafiya',
      centres: 'Nemo Asibitoci',
      emergency: 'Taimakon Gaggawa',
      profile: 'Bayanan Ni',
      workerOverview: 'Taƙaitaccen Aiki',
      workerScanner: 'Na’urar Duba QR',
      workerPatients: 'Nemo Marasa Lafiya',
      workerLogs: 'Tarihin Shiga',
      signOut: 'Fita',
      switchToWorker: 'Koma Likita (Demo)',
      switchToPatient: 'Koma Maras Lafiya (Demo)',
      uploadReportBtn: 'Loda Rahoto',
      scanQrBtn: 'Duba QR',
      homeShort: 'Gida',
      vaultShort: 'Ma’ajiya',
      qrShort: 'Katin QR',
      assistantShort: 'Vitality',
      overviewShort: 'Taƙaitawa',
      scanShort: 'QR',
      patientsShort: 'Marasa Laf.',
      logsShort: 'Tarihi',
    },
    disclaimers: {
      medical:
        'Vitality yana taimaka maka wajen fahimtar bayanan lafiya da tunatar da kai magunguna da alƙawuran asibiti. Ba ya maye gurbin shawarar likita, gwaji, ko magani na ƙwararru. Ko da yaushe ka tuntuɓi ƙwararren ma’aikacin lafiya.',
      emergency:
        'A lokacin gaggawa, nemi taimakon likita nan take. VitalSprings kayan samun bayanai ne kawai, bai kamata ya jinkirta magani na gaggawa ba.',
      demoStorage: 'Ma’ajiyar gwaji a burauza (demo) · ba ma’ajiyar asibiti ta ainihi ba ce.',
      sampleDirectory:
        'Asibitocin Jihar Kwara na Gaskiya: Sunaye, adireshi, lambobin waya na gaskiya da ayyukan da ake yi a kowane asibiti. Ka kira don tabbatar da lokacin aiki.',
    },
    categories: {
      'Laboratory Results': 'Sakamakon Gwajin Dakin Gwaji (Lab)',
      Prescriptions: 'Takardun Magani',
      'Medical Reports': 'Rahotannin Lafiya',
      'Scan and Imaging Reports': 'Rahotannin Sikanin da Hotuna',
      'Discharge Summaries': 'Takaitaccen Sallamar Asibiti',
      'Other Medical Documents': 'Sauran Takardun Lafiya',
    },
    statuses: {
      verified: 'Maras lafiya ya tabbatar',
      awaitingApproval: 'AI ya ciro · Yana jiran amincewa',
      unanalysed: 'Asalin takarda · Ba a fassara ba tukuna',
      all: 'Duka',
      noneRecorded: 'Babu rikodi',
      notSet: 'Ba a saita ba',
      upcoming: 'Masu zuwa',
    },
    greeting: {
      welcome: 'Barka da dawowa',
      subtitle: 'Ma’ajiyar bayanan lafiyarka da katin gaggawa.',
    },
    actions: {
      uploadReport: 'Loda Rahoton Lafiya',
      viewRecords: 'Duba Bayanan Lafiya',
      explainReport: 'Bayyana Rahotona',
      viewQrCard: 'Duba Katin QR Na',
      findCentres: 'Nemo Asibitoci',
      emergencyHelp: 'Taimakon Gaggawa',
      scanQr: 'Duba QR na Maras Lafiya',
      searchPatients: 'Nemo Marasa Lafiya',
      cancel: 'Soke',
      save: 'Ajiye',
      close: 'Rufe',
      delete: 'Goge',
      retry: 'Sake gwadawa',
      openOriginal: 'Duba Asali',
      readAiSummary: 'Karanta Bayanin AI',
      explain: 'Bayyana',
      downloadOriginal: 'Zazzage Asali',
      printCard: 'Buga Kati',
      downloadPng: 'Zazzage Katin PNG',
      copy: 'Kwafa',
      copied: 'An kwafa',
      edit: 'Gyara',
      add: 'Ƙara',
      send: 'Aika',
      clearChat: 'Share hira',
    },
    dashboard: {
      vitalSpringsId: 'Lambar VitalSprings',
      profileCompletion: 'Cikar bayanai',
      allDetailsRecorded: 'An rubuta duk mahimman bayanan gaggawa.',
      qrReadyTitle: 'A shirye yake don duba gaggawa',
      qrCardHeading: 'Katin QR na Gaggawa',
      openFullCard: 'Buɗe Cikakken Kati',
      bloodGroup: 'Rukunin Jini',
      storedRecords: 'Rahotannin da aka ajiye',
      verifiedByYou: 'Waɗanda ka tabbatar',
      awaitingReview: 'Jiran dubawa',
      upcomingVisits: 'Ganin likita na gaba',
      quickActions: 'Ayyuka masu sauri',
      recentReports: 'Rahotannin lafiya na baya-bayan nan',
      openVault: 'Buɗe Ma’ajiyar Lafiya',
      noReportsYet: 'Babu rahotannin lafiya tukuna',
      emergencyInfo: 'Bayanan gaggawa',
      allergies: 'Allergy da aka sani',
      conditions: 'Cututtuka da ake fama da su',
      medications: 'Magungunan da ake sha',
      emergencyContact: 'Lambar gaggawa',
      upcomingAppointments: 'Ganin likita masu zuwa',
      noAppointments: 'Babu alƙawarin ganin likita tukuna. Danna Ƙara don ajiyewa.',
      assistantPromptTitle: 'Kana buƙatar tunatarwar magani ko bayanin sakamakon gwaji?',
      assistantPromptBody:
        'Tambayi Vitality ya bayyana kalmomin likita, ya tuna maka magunguna da alƙawuran asibiti, ko ya tura ka asibiti idan alamu suka yi tsanani.',
      openAssistant: 'Yi Hira da Vitality',
    },
    vault: {
      intro:
        'Ajiye PDF, hotunan sakamakon gwaji, da takardun magani a wuri guda. Ana kiyaye ainihin takardun tare da bayanin AI.',
      closeUploader: 'Rufe Wurin Lodawa',
      uploadHeading: 'Loda takardar lafiya',
      dropHint: 'Saka rahotonka nan, ko danna don zaɓar fayil',
      storedHint: 'An ajiye a burauza (demo) — ba a canza ainihin takarda ba',
      reportTitle: 'Taken rahoto *',
      category: 'Rukuni *',
      reportDate: 'Ranar rahoto',
      facilityName: 'Sunan asibiti / dakin gwaji',
      saveToVault: 'Ajiye a Ma’ajiyar Lafiya',
      saving: 'Ana ajiyewa...',
      searchPlaceholder: 'Nema ta take, asibiti, rukuni, ko sunan fayil...',
      cardsView: 'Katuna',
      timelineView: 'Jerin Lokaci',
      noMatches: 'Ba a sami rahoto mai dacewa ba',
      deleteConfirmTitle: 'Goge wannan rahoton lafiya?',
      deleteConfirmBody: 'Za a goge wannan rahoton da ainihin fayil ɗinsa har abada.',
    },
    modal: {
      originalDocTab: 'Asalin Takarda',
      aiTab: 'Bayanin AI & Dubawa',
      reanalyse: 'Sake nazari da AI',
      explainWithAi: 'Bayyana da Gemini AI',
      preservedNotice:
        'VitalSprings koyaushe yana kiyaye ainihin takardar lafiyarka. Fassara ta Hausa da bayanin AI suna ajiye daban ba su maye gurbin asali ba.',
      analysingText: 'Ana nazarin rahoto da Gemini AI...',
      analysingSub: 'Ana karanta kalmomi da lambobin gwaji a harshen Hausa.',
      aiUnavailable: 'Bayanin AI ba ya samuwa yanzu',
      noAiYet: 'Ba a yi bayanin AI ga wannan rahoton ba tukuna',
      noAiYetBody:
        'Yi amfani da Vitality don bayyana kalmomin likita, nuna lambobin gwaji masu yawa ko kaɗan, da ciro bayanai don amincewarka.',
      translateBtn: 'Fassara Rahoto zuwa Hausa',
      translating: 'Ana fassara...',
      showOriginal: 'Nuna Asali (Turanci)',
      showTranslated: 'Nuna Fassara (Hausa)',
      translatedBanner: 'Fassara zuwa Hausa (ainihin takardar na nan daram)',
      sections: {
        about: 'Abin da wannan rahoto yake magana a kai',
        keyFindings: 'Muhimman abubuwan da aka gano',
        abnormalValues: 'Lambobin gwajin da suka fi ko suka gaza iyaka',
        termsExplained: 'Bayanin kalmomin likita masu muhimmanci',
        generalMeaning: 'Ma’anar waɗannan sakamako a taƙaice',
        questionsForDoctor: 'Tambayoyin da za ka iya yi wa likitanka',
        requiringReview: 'Abubuwan da ke buƙatar dubawar likita',
        missingOrUnclear: 'Bayanan da suka ɓace ko ba su fito sarai ba',
      },
      table: {
        test: 'Gwaji',
        reportedValue: 'Sakamako',
        refRange: 'Iyaka',
        flag: 'Alama',
      },
      reviewHeading: 'Duba bayanan da aka ciro kafin adanawa',
      reviewSub:
        'Gyara duk abin da bai yi daidai ba. Bayanan da ka amince da su za su shiga bayanan gaggawarka.',
      approveBtn: 'Amince & Ƙara zuwa Bayanai Na',
      updateApprovedBtn: 'Sabunta Bayanan da Na Amince',
      approvedPrefix: 'An amince',
    },
    explainer: {
      uploadHeading: 'Loda sabon rahoto don bayyanawa',
      uploadBody:
        'VitalSprings zai fara adana ainihin takardarka, sannan Gemini AI zai bayyana sakamakon a cikin harshen Hausa mai sauƙin fahimta.',
      selectLabel: 'Zaɓi takardar lafiya (PDF, JPG, PNG, WebP, TXT)',
      pickExisting: 'Ko bayyana rahoton da ke cikin Ma’ajiyar Lafiyarka',
      readyToAnalyse: 'A shirye don nazari',
      openExplanation: 'Buɗe Bayani',
      analyseAndExplain: 'Yi Nazari & Bayyana',
      noSavedRecords: 'Babu rahoto tukuna. Loda ɗaya a sama don farawa.',
    },
    assistant: {
      title: 'Vitality',
      welcome:
        'Sannu! Ni ne Vitality, mataimakin lafiyarka na VitalSprings. Zan iya bayyana sakamakon gwajinka, in tuna maka magungunanka da ranakun ganin likita, in kuma nuna maka asibitin Kwara na gaskiya idan abu ya yi tsanani. Me kake son taimako da shi yau?',
      connectedPrefix: 'Yana haɗe da bayananka',
      recordsWord: 'rahotanni',
      thinking: 'Ina tunani...',
      starterHeading: 'Tambayoyin da za ka iya gwadawa',
      starters: [
        'Taƙaita abin da ke cikin Ma’ajiyar Lafiyata yanzu',
        'Menene gwajin HbA1c ko PCV ke aunawa cikin Hausa mai sauƙi?',
        'Taimake ni in shirya tambayoyi 4 don ziyarar likita ta gaba',
        'Ta yaya katin QR na gaggawa ke kare sirrina?',
      ],
      inputPlaceholder: 'Yi tambaya game da gwaji, rahotonninka, ko ziyarar asibiti...',
      retryMessage: 'Sake aika saƙo',
    },
    qrCard: {
      cardSubtitle: 'Katin Shaida na Lafiya na Gaggawa',
      scanInstruction:
        'Duba wannan lambar QR da kyamarar waya don buɗe hanyar haɗin bayanan gaggawa na maras lafiya.',
      heading: 'Riƙe katinka ko adana shi a wayarka',
      body: 'Buga kwafi ko adana hoton PNG a wayarka. Idan aka duba QR ɗin, zai buɗe hanyar haɗin bayanan gaggawa kai tsaye ga likitocin da aka ba izini.',
      privacyTitle: 'Hanyar haɗi kai tsaye & sirri',
      privacyBody:
        'Lambar QR tana ɗauke da hanyar haɗin VitalSprings da lambar bincike mara sirri kawai — ba cikakkun bayanan lafiya ba.',
      linkTitle: 'Hanyar haɗin bayanan QR',
      openLinkBtn: 'Gwada Hanyar Haɗin QR',
    },
    scanner: {
      heading: 'Na’urar Duba QR ta Gaggawa',
      subtitle:
        'Duba katin QR na VitalSprings da kyamara, loda hoton katin, ko shigar da lambar maras lafiya.',
      startCamera: 'Fara Kyamara',
      stopCamera: 'Tsayar da Kyamara',
      cameraInactive: 'Kyamara ba ta aiki. Fara kyamara ko loda hoton QR.',
      uploadQrImage: 'Loda Hoton Katin QR',
      manualPlaceholder: 'Ko shigar da lambar VitalSprings / token...',
      lookupBtn: 'Nema',
      simulateHeading: 'Gwada duba QR (demo)',
      simulateSub: 'Zaɓi katin maras lafiya na gwaji don gwadawa ba tare da kyamara ba.',
      confirmTitle: 'Tabbatar da shiga gaggawa',
      reasonLabel: 'Dalilin buɗe bayanan gaggawa (ana rubutawa)',
      confirmBody: 'Za a rubuta wannan shiga tare da lambar likita, lokaci, da dalili.',
      openProfileBtn: 'Buɗe Bayanan Gaggawa',
    },
    emergency: {
      heading: 'A cikin gaggawar rai, nemi taimako nan take',
      nationalEmergency: 'Lambar Gaggawa ta Najeriya',
      policeFire: '‘Yan Sanda / Kashe Gobara / Ceto',
      noDispatchNote:
        'VitalSprings ba ya tura motar asibiti (ambulance). Danna lambobin sama zai buɗe wayarka kai tsaye.',
      contactTitle: 'Lambar gaggawarka',
      showQrTitle: 'Nuna katin QR na lafiya',
      showQrBody: 'Bar likita ya duba katinka don ganin allergy, rukunin jini, da magunguna nan take.',
      guidanceTitle: 'Yayin neman taimakon lafiya',
      guidanceItems: [
        'Kwantar da hankali ka kira 112 ko ka nemi wani ya kai maras lafiya asibiti mafi kusa.',
        'Kada ka jinkirta zuwa asibiti saboda neman bayanan waya — magani ya fi muhimmanci.',
        'Riƙe katin QR na VitalSprings a shirye domin likitocin asibiti.',
        'Faɗa wa likitoci nan take duk wata allergy mai haɗari.',
      ],
      findCentresBtn: 'Nemo Misalin Asibitoci a Ilorin',
    },
    centres: {
      searchPlaceholder: 'Nemo sunan asibiti, Tanke, GRA, sabis...',
      useLocation: 'Yi Amfani da Wurina',
      emergencyUnitOnly: 'Akwai sashin gaggawa',
      openDirections: 'Buɗe Hanya',
      call: 'Kira',
      noResults: 'Babu misalin asibiti da ya dace da bincikenka.',
    },
    profile: {
      personalDetails: 'Bayanan kanka',
      fullName: 'Cikakken suna',
      dob: 'Ranar haihuwa',
      gender: 'Jinsi',
      phone: 'Lambar waya',
      email: 'Imel',
      state: 'Jiha',
      lga: 'Ƙaramar Hukuma (LGA)',
      address: 'Adireshin gida',
      clinicalSummary: 'Taƙaitaccen bayanan lafiya & gaggawa',
      bloodGroup: 'Rukunin jini',
      genotype: 'Genotype',
      allergiesLabel: 'Allergy (raba da waƙafi)',
      conditionsLabel: 'Cututtuka (raba da waƙafi)',
      medicationsLabel: 'Magunguna (raba da waƙafi)',
      emergencyContact: 'Lambar gaggawa',
      saveChanges: 'Ajiye Canje-canje',
      savedMessage: 'An sabunta bayananka kuma an haɗa su da katin QR.',
    },
    worker: {
      overviewTitle: 'Taƙaitaccen Aiki',
      demoPatients: 'Marasa lafiya (demo)',
      totalRecords: 'Duk rahotanni',
      allergyAlerts: 'Gargaɗin allergy',
      accessEvents: 'Tarihin shiga',
      registryTitle: 'Rijistar marasa lafiya (demo)',
      registrySub: 'Nema ta suna, lambar VitalSprings, waya, ko LGA.',
      searchPlaceholder: 'Nemo marasa lafiya...',
      openProfile: 'Buɗe Bayanai',
      recentlyAccessed: 'Waɗanda aka buɗe kwanan nan',
      viewFullLog: 'Duba duka tarihi',
      backToWorkspace: 'Koma wurin aikin likita',
      missingInfoTitle: 'Bayanan da suka ɓace ko ba su cika ba',
      availableRecords: 'Rahotannin lafiya da ke akwai',
    },
    qrGate: {
      heading: 'Hanyar Haɗin Katin QR na VitalSprings',
      subtitle: 'Wannan lambar QR tana haɗuwa kai tsaye zuwa bayanan maras lafiya a ƙasa.',
      openAsClinician: 'Buɗe Bayanan Gaggawa (Likita Demo)',
      openAsPatient: 'Shiga a Matsayin Wannan Maras Lafiya (Demo)',
      backToApp: 'Koma Babban Shafi',
      privacyNote:
        'Wannan hanyar haɗi tana ɗauke da lambar bincike mara sirri kawai. Ana rubuta shigar gaggawa.',
    },
    auth: {
      heroTitle: 'Tarihin lafiyarka, a bayyane kuma a shirye lokacin da ake buƙata.',
      heroBody:
        'VitalSprings yana adana sakamakon gwaji, takardun magani, allergy, da lambobin gaggawa a wuri guda don Najeriya — farawa daga Jihar Kwara.',
      signInTab: 'Shiga',
      registerTab: 'Buɗe Asusun Maras Lafiya',
      signInHeading: 'Shiga VitalSprings',
      signInSub: 'Shiga ma’ajiyar lafiyarka ko gwada misalin Jihar Kwara.',
      emailLabel: 'Adireshin imel',
      passwordLabel: 'Kalmar sirri',
      signInBtn: 'Shiga',
      quickDemoLabel: 'Shiga ta gwaji mai sauri (Jihar Kwara)',
      workerDemoTitle: 'Shigar Ma’aikacin Lafiya (Demo)',
      workerDemoSub: 'Dr. Sadiq Bello · Duba QR gaggawa da bayanan marasa lafiya',
      registerHeading: 'Buɗe bayanan VitalSprings',
      registerSub: 'Za ka samu lambar VitalSprings da katin QR na gaggawa nan take.',
      registerBtn: 'Buɗe Asusu & Katin QR',
    },
    labels: {
      demoData: 'Ma’ajiyar gwaji (demo)',
      language: 'Harshe',
      sample: 'Misali',
    },
  },

  nup: {
    nav: {
      dashboard: 'Shafi Ganci',
      vault: 'Kata Lafia',
      explain: 'Bàya Àbájáde',
      assistant: 'Vitality',
      qrCard: 'Káàdì QR Lafia',
      centres: 'Wá Asibiti',
      emergency: 'Gwa Gaggawa',
      profile: 'Àkọsílẹ̀ Mi',
      workerOverview: 'Ìtàn Dokita',
      workerScanner: 'Èyí Duba QR',
      workerPatients: 'Wá Ezà Batan',
      workerLogs: 'Àkọsílẹ̀ Lò',
      signOut: 'Já',
      switchToWorker: 'Lo Dokita (Demo)',
      switchToPatient: 'Lo Ezà Batan (Demo)',
      uploadReportBtn: 'Loda Rahoto',
      scanQrBtn: 'Duba QR',
      homeShort: 'Emi',
      vaultShort: 'Kata',
      qrShort: 'QR Mi',
      assistantShort: 'Vitality',
      overviewShort: 'Ìtàn',
      scanShort: 'QR',
      patientsShort: 'Ezà Batan',
      logsShort: 'Àkọsílẹ̀',
    },
    disclaimers: {
      medical:
        'Vitality e wu wo le eye nyá etun lafia be ìránnilétí egùn ko ìpàdé asibiti. Wo jin dandan be goro dokita, gwaji ko egwa nyá dokita a. Ga e lo wo dokita ganci nya lafia kamun bo.',
      emergency:
        'Eko gaggawa bo, wu lo asibiti kamun. VitalSprings yi nyan àkọsílẹ̀ kè, wo gí la tso egwa gaggawa ya a.',
      demoStorage: 'Èkà gwaji nya burauza (demo) · wo yi èkà asibiti ganci a.',
      sampleDirectory:
        'Asibiti Ganci Kwara State: Sunan asibiti, àdírẹ́sì, nọ́mbà fóònù ganci be etun tò wọn e ṣe. Kpákó àlàyé wun lo kamun bo.',
    },
    categories: {
      'Laboratory Results': 'Abájáde Gwaji Lab',
      Prescriptions: 'Takarda Egùn',
      'Medical Reports': 'Rahoto Lafia',
      'Scan and Imaging Reports': 'Rahoto Scan & Foto',
      'Discharge Summaries': 'Àkọsílẹ̀ Já Asibiti',
      'Other Medical Documents': 'Takarda Lafia Mìíràn',
    },
    statuses: {
      verified: 'Ezà batan gà yè',
      awaitingApproval: 'AI lá já · E dò gàyè',
      unanalysed: 'Takarda ganci · A kò tíì bàya',
      all: 'Kpàkàtà',
      noneRecorded: 'Kò sí àkọsílẹ̀',
      notSet: 'A kò fi sí i',
      upcoming: 'E bọ̀',
    },
    greeting: {
      welcome: 'Kúàbọ̀',
      subtitle: 'Kata àkọsílẹ̀ lafia wo be káàdì QR gaggawa.',
    },
    actions: {
      uploadReport: 'Loda Rahoto Lafia',
      viewRecords: 'Le Àkọsílẹ̀ Lafia Mi',
      explainReport: 'Bàya Rahoto Mi',
      viewQrCard: 'Le Káàdì QR Mi',
      findCentres: 'Wá Asibiti',
      emergencyHelp: 'Gwa Gaggawa',
      scanQr: 'Duba QR Ezà Batan',
      searchPatients: 'Wá Ezà Batan',
      cancel: 'Gí',
      save: 'Kà',
      close: 'Kú',
      delete: 'Pà',
      retry: 'Tún gbìyànjú',
      openOriginal: 'Le Takarda Ganci',
      readAiSummary: 'Kà Àlàyé AI',
      explain: 'Bàya',
      downloadOriginal: 'Gba Takarda Ganci',
      printCard: 'Tẹ Káàdì',
      downloadPng: 'Gba Káàdì PNG',
      copy: 'Dà kọ',
      copied: 'A dà kọ',
      edit: 'Gyara',
      add: 'Fi kún',
      send: 'Tún fi',
      clearChat: 'Nu ìjíròrò',
    },
    dashboard: {
      vitalSpringsId: 'Nọ́mbà VitalSprings',
      profileCompletion: 'Ìparí àkọsílẹ̀',
      allDetailsRecorded: 'A kà gbàgbà etun gaggawa.',
      qrReadyTitle: 'Ó ṣetán fún duba gaggawa',
      qrCardHeading: 'Káàdì QR Lafia Gaggawa',
      openFullCard: 'Ṣí Káàdì Kpàkàtà',
      bloodGroup: 'Egbà Egbá (Blood Group)',
      storedRecords: 'Àkọsílẹ̀ àkà',
      verifiedByYou: 'Èyí wo gà yè',
      awaitingReview: 'E dò duba',
      upcomingVisits: 'Ìbẹ̀wò dokita e bọ̀',
      quickActions: 'Etun Kíákíá',
      recentReports: 'Rahoto lafia kamun nana',
      openVault: 'Ṣí Kata Lafia',
      noReportsYet: 'Kò sí rahoto lafia síbẹ̀',
      emergencyInfo: 'Etun gaggawa',
      allergies: 'Allergy (Àléjì)',
      conditions: 'Batan tò wà',
      medications: 'Egùn tò lò',
      emergencyContact: 'Ezà gaggawa',
      upcomingAppointments: 'Ìpàdé asibiti e bọ̀',
      noAppointments: 'Kò sí ìpàdé síbẹ̀. Dà Fi kún ka tso ọ̀kan.',
      assistantPromptTitle: 'Wo de ìbéèrè nya abájáde lab ko ìránnilétí egùn?',
      assistantPromptBody:
        'Bí Vitality ka bàya ọ̀rọ̀ dokita, rán wo létí egùn ko ìpàdé asibiti, ko gwa wo lo asibiti ganci.',
      openAssistant: 'Ṣí Vitality',
    },
    vault: {
      intro:
        'Kà PDF, foto abájáde lab, be takarda egùn ebi kan. Takarda ganci e kà ebi àìyípadà kpẹ́ àlàyé AI.',
      closeUploader: 'Kú Apótí Loda',
      uploadHeading: 'Loda takarda lafia',
      dropHint: 'Fi rahoto wo ebi, ko dà ebi ka yan fayil',
      storedHint: 'A kà nya burauza wo (demo) — takarda ganci kò yí padà',
      reportTitle: 'Àkọlé rahoto *',
      category: 'Ìsọ̀rí *',
      reportDate: 'Ọjọ́ rahoto',
      facilityName: 'Sunan asibiti / lab',
      saveToVault: 'Kà e Kata Lafia',
      saving: 'E kà...',
      searchPlaceholder: 'Wá ebi àkọlé, asibiti, ìsọ̀rí, ko fayil...',
      cardsView: 'Káàdì',
      timelineView: 'Àkókò',
      noMatches: 'Kò sí àkọsílẹ̀ tò bá ìwá mu',
      deleteConfirmTitle: 'Pà àkọsílẹ̀ lafia nana?',
      deleteConfirmBody: 'Rahoto nana be fayil ganci wun yóò pà kpátákpátá.',
    },
    modal: {
      originalDocTab: 'Takarda Ganci',
      aiTab: 'Àlàyé AI & Duba',
      reanalyse: 'Tún se àyẹ̀wò AI',
      explainWithAi: 'Bàya be Gemini AI',
      preservedNotice:
        'VitalSprings e kà takarda lafia ganci wo ní àìyípadà. Ìtumọ̀ Nupe be àlàyé AI wà ní ọ̀tọ̀.',
      analysingText: 'E se àyẹ̀wò rahoto be Gemini AI...',
      analysingSub: 'E kà àwọn àbájáde lafia e èdè Nupe.',
      aiUnavailable: 'Àlàyé AI kò sí lọ́wọ́',
      noAiYet: 'A kò tíì se àlàyé AI fún takarda nana',
      noAiYetBody:
        'Lò Vitality ka bàya ọ̀rọ̀ dokita, le iye tò ga ko tò kéré e abájáde lab, ka duba wun.',
      translateBtn: 'Túmọ̀ Rahoto sí Nupe',
      translating: 'E túmọ̀...',
      showOriginal: 'Le Takarda Ganci',
      showTranslated: 'Le Ìtumọ̀ Nupe',
      translatedBanner: 'Ìtumọ̀ Nupe (takarda ganci kò yí padà)',
      sections: {
        about: 'Nyan tò rahoto nana sọ',
        keyFindings: 'Àkíyèsí ganci',
        abnormalValues: 'Iye tò ga ko tò kéré',
        termsExplained: 'Ọ̀rọ̀ dokita tò a bàya',
        generalMeaning: 'Ìtumọ̀ e àkótán',
        questionsForDoctor: 'Ìbéèrè fún dokita wo',
        requiringReview: 'Nyan tò nílò dokita duba',
        missingOrUnclear: 'Etun tò kò ṣe kedere',
      },
      table: {
        test: 'Gwaji',
        reportedValue: 'Iye Abájáde',
        refRange: 'Ìwọ̀n',
        flag: 'Àmì',
      },
      reviewHeading: 'Duba etun tò a fá já kamun wo kà e àkọsílẹ̀',
      reviewSub: 'Gyara nyan tò kò tọ́. Èyí wo gà yè yóò lo àkọsílẹ̀ gaggawa wo.',
      approveBtn: 'Gà yè & Fi kún Àkọsílẹ̀ Mi',
      updateApprovedBtn: 'Tún Gyara Etun Tò Mo Gà Yè',
      approvedPrefix: 'A gà yè',
    },
    explainer: {
      uploadHeading: 'Loda rahoto tuntun fún bàya',
      uploadBody: 'VitalSprings yóò kà takarda ganci wo, e bọ̀ Gemini AI bàya wun e èdè Nupe.',
      selectLabel: 'Yan takarda lafia (PDF, JPG, PNG, WebP, TXT)',
      pickExisting: 'Ko bàya rahoto tò wà e Kata Lafia wo',
      readyToAnalyse: 'Ó ṣetán fún bàya',
      openExplanation: 'Ṣí Àlàyé',
      analyseAndExplain: 'Duba & Bàya',
      noSavedRecords: 'Kò sí àkọsílẹ̀ síbẹ̀. Loda ọ̀kan lókè.',
    },
    assistant: {
      title: 'Vitality',
      welcome:
        'Kúàbọ̀! Èmi yi Vitality, yégù lafia wo ní VitalSprings. Mì lè bàya abájáde lab, rán wo létí egùn be ìpàdé asibiti, ko tọ́ka wo lo asibiti Kwara State ganci.',
      connectedPrefix: 'Ó so mọ́ àkọsílẹ̀ wo',
      recordsWord: 'àkọsílẹ̀',
      thinking: 'E ronú...',
      starterHeading: 'Ìbéèrè tò wo lè gbìyànjú',
      starters: [
        'Se àkótán nyan tò wà e Kata Lafia mi',
        'Kí HbA1c ko PCV e wọn e èdè Nupe?',
        'Gwa mì sà ìbéèrè gúnnin fún dokita mi',
        'Báwo káàdì QR gaggawa mi e kà etun mi?',
      ],
      inputPlaceholder: 'Bí nya abájáde lab, ọ̀rọ̀ dokita, ko ìbẹ̀wò asibiti...',
      retryMessage: 'Tún fi',
    },
    qrCard: {
      cardSubtitle: 'Káàdì Ìdánimọ̀ Lafia Gaggawa',
      scanInstruction: 'Duba káàdì QR nana be kámẹ́rà fóònù ka ṣí àkọsílẹ̀ VitalSprings ezà batan.',
      heading: 'Kò káàdì wo ko kà wun e fóònù',
      body: 'Kà PNG e fóònù wo ko tẹ wun já. Duba QR yóò ṣí ìjápọ̀ àkọsílẹ̀ wo tààrà fún dokita.',
      privacyTitle: 'Ìjápọ̀ tààrà & ààbò',
      privacyBody: 'Káàdì QR wo de àmì ìdánimọ̀ kè — kò gbé àkọsílẹ̀ lafia wo e QR bo.',
      linkTitle: 'Ìjápọ̀ QR àkọsílẹ̀ wo',
      openLinkBtn: 'Dán Ìjápọ̀ QR Wò',
    },
    scanner: {
      heading: 'Èyí Duba QR Gaggawa',
      subtitle: 'Duba káàdì QR VitalSprings be kámẹ́rà, loda foto káàdì, ko kọ nọ́mbà ID.',
      startCamera: 'Bẹ̀rẹ̀ Kámẹ́rà',
      stopCamera: 'Dá Kámẹ́rà',
      cameraInactive: 'Kámẹ́rà kò ṣiṣẹ́. Bẹ̀rẹ̀ kámẹ́rà ko loda foto QR.',
      uploadQrImage: 'Loda Foto Káàdì QR',
      manualPlaceholder: 'Ko kọ nọ́mbà VitalSprings / token...',
      lookupBtn: 'Wá',
      simulateHeading: 'Dán duba QR wò (demo)',
      simulateSub: 'Yan káàdì misali ka dán duba gaggawa wò.',
      confirmTitle: 'Gà yè ìwọlé gaggawa',
      reasonLabel: 'Ìdí duba àkọsílẹ̀ gaggawa (a kà wun)',
      confirmBody: 'A yóò kà àkókò be ìdí ìwọlé wo.',
      openProfileBtn: 'Ṣí Àkọsílẹ̀ Gaggawa',
    },
    emergency: {
      heading: 'Eko gaggawa, wu gwa kamun',
      nationalEmergency: 'Gaggawa Naijiria',
      policeFire: 'Ọlọ́pàá / Panápaná',
      noDispatchNote: 'VitalSprings kò pe ọkọ̀ aláìsàn fúnra wun. Nọ́mbà lókè e lò fóònù wo.',
      contactTitle: 'Ezà gaggawa wo',
      showQrTitle: 'Fi káàdì QR lafia wo hàn',
      showQrBody: 'Jẹ́ dokita duba káàdì wo ka le allergy, blood group, be egùn wo kamun.',
      guidanceTitle: 'Eko wo e wá gwa asibiti',
      guidanceItems: [
        'Pe 112 ko lo asibiti gaggawa tò sún mọ́.',
        'Gí tso ìtọ́jú dúró ka wá takarda ayélujára.',
        'Mú káàdì QR VitalSprings wo ṣetán fún dokita.',
        'Sọ fún dokita kamun nya allergy tò wo de.',
      ],
      findCentresBtn: 'Wá Asibiti Misali e Ilorin',
    },
    centres: {
      searchPlaceholder: 'Wá sunan asibiti, Tanke, GRA...',
      useLocation: 'Lò Ibi Tò Mo Wà',
      emergencyUnitOnly: 'Ẹ̀ka gaggawa wà',
      openDirections: 'Ṣí Ọ̀nà',
      call: 'Pè',
      noResults: 'Kò sí asibiti misali tò bá ìwá mu.',
    },
    profile: {
      personalDetails: 'Etun ara ẹni',
      fullName: 'Sunan kpàkàtà',
      dob: 'Ọjọ́ ìbí',
      gender: 'Akọ ko Abo',
      phone: 'Nọ́mbà fóònù',
      email: 'Ímeèlì',
      state: 'Ìpínlẹ̀',
      lga: 'LGA',
      address: 'Àdírẹ́sì emi',
      clinicalSummary: 'Àkótán lafia & gaggawa',
      bloodGroup: 'Blood group',
      genotype: 'Genotype',
      allergiesLabel: 'Allergy (pín be kọ́mà)',
      conditionsLabel: 'Batan tò wà (pín be kọ́mà)',
      medicationsLabel: 'Egùn tò lò (pín be kọ́mà)',
      emergencyContact: 'Ezà gaggawa',
      saveChanges: 'Kà Àtúnṣe',
      savedMessage: 'A kà àtúnṣe àkọsílẹ̀ wo e káàdì QR.',
    },
    worker: {
      overviewTitle: 'Ìtàn Dokita',
      demoPatients: 'Ezà batan demo',
      totalRecords: 'Gbàgbà àkọsílẹ̀',
      allergyAlerts: 'Ìkìlọ̀ allergy',
      accessEvents: 'Ìwọlé tò a kà',
      registryTitle: 'Àkójọ ezà batan (demo)',
      registrySub: 'Wá ebi sunan, VitalSprings ID, fóònù, ko LGA.',
      searchPlaceholder: 'Wá ezà batan...',
      openProfile: 'Ṣí Àkọsílẹ̀',
      recentlyAccessed: 'Àkọsílẹ̀ tò a ṣí kamun nana',
      viewFullLog: 'Le àkọsílẹ̀ kpàkàtà',
      backToWorkspace: 'Padà ebi etun dokita',
      missingInfoTitle: 'Etun tò ṣẹ́ kù',
      availableRecords: 'Àkọsílẹ̀ lafia tò wà',
    },
    qrGate: {
      heading: 'Ìjápọ̀ QR VitalSprings',
      subtitle: 'Káàdì QR nana e lo tààrà e àkọsílẹ̀ ezà batan ebi isàlẹ̀.',
      openAsClinician: 'Ṣí Àkọsílẹ̀ Gaggawa (Dokita Demo)',
      openAsPatient: 'Wọlé gẹ́gẹ́ bí Ezà Batan Nana (Demo)',
      backToApp: 'Lo Emi VitalSprings',
      privacyNote: 'Àmì ìdánimọ̀ kè wà e ìjápọ̀ nana. A yóò kà ìwọlé gaggawa.',
    },
    auth: {
      heroTitle: 'Ìtàn lafia wo, ṣe kedere eko àkókò gaggawa.',
      heroBody:
        'VitalSprings e kà abájáde lab, takarda egùn, allergy, be ezà gaggawa ebi kan fún Naijiria — bẹ̀rẹ̀ e Kwara State.',
      signInTab: 'Wọlé',
      registerTab: 'Se Àkọsílẹ̀ Ezà Batan',
      signInHeading: 'Wọlé e VitalSprings',
      signInSub: 'Wọlé e kata lafia wo ko dán misali Kwara State wò.',
      emailLabel: 'Ímeèlì',
      passwordLabel: 'Ọ̀rọ̀ aṣínà',
      signInBtn: 'Wọlé',
      quickDemoLabel: 'Ìwọlé demo kíákíá (Kwara State)',
      workerDemoTitle: 'Ìwọlé Dokita (Demo)',
      workerDemoSub: 'Dr. Sadiq Bello · Duba QR gaggawa & àkọsílẹ̀',
      registerHeading: 'Se àkọsílẹ̀ VitalSprings wo',
      registerSub: 'Wo yóò gba nọ́mbà VitalSprings be káàdì QR gaggawa kamun.',
      registerBtn: 'Se Àkọsílẹ̀ & Káàdì QR',
    },
    labels: {
      demoData: 'Èkà demo',
      language: 'Èdè',
      sample: 'Misali',
    },
  },

  bba: {
    nav: {
      dashboard: 'Diru Bɔrɔru',
      vault: 'Bɔrɔru Wãa Sɑɑ',
      explain: 'Wãa Gbararɔ Tɔ̃yɑ',
      assistant: 'Vitality',
      qrCard: 'Kati QR Bɔrɔru',
      centres: 'Dɔkitaa Yeru Wɑ',
      emergency: 'Gaggawa Sɔ̃ru',
      profile: 'Nɛn Gari',
      workerOverview: 'Dɔkitaa Diru',
      workerScanner: 'QR Dubaaru',
      workerPatients: 'Bɔrɔri Wɑ',
      workerLogs: 'Wɔrɔru Gari',
      signOut: 'Yari',
      switchToWorker: 'Dɔkitaa (Demo)',
      switchToPatient: 'Bɔrɔri (Demo)',
      uploadReportBtn: 'Loda Gbararɔ',
      scanQrBtn: 'Duba QR',
      homeShort: 'Yeru',
      vaultShort: 'Wãa Sɑɑ',
      qrShort: 'QR',
      assistantShort: 'Vitality',
      overviewShort: 'Diru',
      scanShort: 'QR',
      patientsShort: 'Bɔrɔri',
      logsShort: 'Gari',
    },
    disclaimers: {
      medical:
        'Vitality u la kà kpuro bu wã kpãa bɔrɔru sɔɔ, wɔrɔru kɑ yɑ̃ɑ sɔ̃. U ǹ kà wãru, gbararɔ, ǹ kun mɛ dɔkitaa wɔrɔru gbɔ̃re. A dɔkitaa ɡɛ̀rɛ wãa sãa kpuro.',
      emergency:
        'Gaggawa sɑɑ sɔɔ, dɔkitaa sɔ̃ru wɑ tɛ̃. VitalSprings u wã gari sɑɑ kɔ̃ru, u ǹ dɔkitaa sɔ̃ru kpɛ̃.',
      demoStorage: 'Demo burauza wãa sɑɑ · u ǹ dɔkitaa yeru gãa ba.',
      sampleDirectory:
        'Dɔkitaa Yeru Gãa Kwara State: Yĩsiru, fonu gãa kɑ sɔ̃ru bɑ wɑ Ilorin kɑ Kwara State sɔɔ. Wɑɑ gari ɡbɛ̃ sɔ̃ɔ kɔ̃ru.',
    },
    categories: {
      'Laboratory Results': 'Gbararɔ Lab',
      Prescriptions: 'Wɔrɔru Takɑrɑ',
      'Medical Reports': 'Bɔrɔru Gbararɔ',
      'Scan and Imaging Reports': 'Scan & Foto Gbararɔ',
      'Discharge Summaries': 'Yari Gbararɔ',
      'Other Medical Documents': 'Takɑrɑ Tɔnɑ Bɔrɔru',
    },
    statuses: {
      verified: 'Bɔrɔri gɛ̀rɛ',
      awaitingApproval: 'AI kpɛrɑ · Wãa gɛ̀rɛ',
      unanalysed: 'Takɑrɑ gãa · Bɑ ǹ tɔ̃yɑ',
      all: 'Kpuro',
      noneRecorded: 'Gari kɑɑ',
      notSet: 'Bɑ ǹ sɑ̃',
      upcoming: 'Mɔɔ nɛɛ',
    },
    greeting: {
      welcome: 'Maraba / Bɛ̃ɛrɑ',
      subtitle: 'Wun bɔrɔru takɑrɑ kɑ gaggawa kati QR.',
    },
    actions: {
      uploadReport: 'Loda Gbararɔ',
      viewRecords: 'Nɛn Bɔrɔru Gari Mɛ',
      explainReport: 'Tɔ̃yɑ Nɛn Gbararɔ',
      viewQrCard: 'Nɛn Kati QR Mɛ',
      findCentres: 'Dɔkitaa Yeru Wɑ',
      emergencyHelp: 'Gaggawa Sɔ̃ru',
      scanQr: 'Duba Kati QR',
      searchPatients: 'Wɑ Bɔrɔri',
      cancel: 'Kɛ̃',
      save: 'Kɔ̃',
      close: 'Kũ',
      delete: 'Gbɔ̃',
      retry: 'Kpɛ̃ kpɑtɛ',
      openOriginal: 'Takɑrɑ Gãa Mɛ',
      readAiSummary: 'AI Tɔ̃yɑ Kɑ',
      explain: 'Tɔ̃yɑ',
      downloadOriginal: 'Kɔ̃ Takɑrɑ Gãa',
      printCard: 'Buga Kati',
      downloadPng: 'Kɔ̃ Kati PNG',
      copy: 'Kwafa',
      copied: 'A kwafa',
      edit: 'Kpɛ̃rɛ',
      add: 'Wɑrɑ',
      send: 'Gɔ̃',
      clearChat: 'Gbɔ̃ gari',
    },
    dashboard: {
      vitalSpringsId: 'Nɔmbɑ VitalSprings',
      profileCompletion: 'Gari gbɑ̃',
      allDetailsRecorded: 'Gaggawa gari kpuro a kɔ̃.',
      qrReadyTitle: 'A sɔ̃ gaggawa duba sɔɔ',
      qrCardHeading: 'Kati QR Gaggawa',
      openFullCard: 'Kati Kpuro Mɛ',
      bloodGroup: 'Yɛm (Blood Group)',
      storedRecords: 'Takɑrɑ kɔ̃ru',
      verifiedByYou: 'Wun gɛ̀rɛ',
      awaitingReview: 'Wãa duba',
      upcomingVisits: 'Dɔkitaa yeru nɛɛ',
      quickActions: 'Sɔ̃ru Tɛ̃',
      recentReports: 'Gbararɔ tɛ̃',
      openVault: 'Wãa Sɑɑ Mɛ',
      noReportsYet: 'Gbararɔ kɑɑ',
      emergencyInfo: 'Gaggawa gari',
      allergies: 'Allergy',
      conditions: 'Bɔrɔru sɔɔ',
      medications: 'Wɔrɔru',
      emergencyContact: 'Gaggawa sɔ̃kɔ',
      upcomingAppointments: 'Dɔkitaa yɑ̃ɑ nɛɛ',
      noAppointments: 'Yɑ̃ɑ kɑɑ. Wɑrɑ kɑ bɑ kɔ̃.',
      assistantPromptTitle: 'Wun lɛ lɛ̃ɛrɛ lab gbararɔ ǹ kun mɛ wɔrɔru sɔ̃?',
      assistantPromptBody:
        'Vitality bikiɑ bu wun lab gbararɔ tɔ̃yɑ, wɔrɔru kɑ dɔkitaa yɑ̃ɑ sɔ̃, ǹ kun mɛ dɔkitaa yeru gãa wɑ.',
      openAssistant: 'Vitality Mɛ',
    },
    vault: {
      intro: 'Kɔ̃ PDF, lab foto, kɑ wɔrɔru takɑrɑ diru kɛ̃. Takɑrɑ gãa u kɔ̃ AI tɔ̃yɑ sɔɔ.',
      closeUploader: 'Kũ Loda Diru',
      uploadHeading: 'Loda bɔrɔru takɑrɑ',
      dropHint: 'Sɔ̃ gbararɔ nɑ, ǹ kun mɛ wɑ fayil',
      storedHint: 'A kɔ̃ burauza sɔɔ (demo) — takɑrɑ gãa u ǹ kpɛ̃rɛ',
      reportTitle: 'Gbararɔ yĩsiru *',
      category: 'Sɔɔ *',
      reportDate: 'Gbararɔ sɑɑ',
      facilityName: 'Dɔkitaa yeru / lab yĩsiru',
      saveToVault: 'Kɔ̃ Wãa Sɑɑ sɔɔ',
      saving: 'A kɔ̃...',
      searchPlaceholder: 'Wɑ yĩsiru, dɔkitaa yeru, sɔɔ...',
      cardsView: 'Kati',
      timelineView: 'Sɑɑ',
      noMatches: 'Gari kɑɑ wun wɑ sɔɔ',
      deleteConfirmTitle: 'Gbɔ̃ takɑrɑ wi?',
      deleteConfirmBody: 'Gbararɔ wi kɑ takɑrɑ gãa u kɔ̃ gbɔ̃.',
    },
    modal: {
      originalDocTab: 'Takɑrɑ Gãa',
      aiTab: 'AI Tɔ̃yɑ & Duba',
      reanalyse: 'Kpɛ̃ AI duba',
      explainWithAi: 'Tɔ̃yɑ kɑ Gemini AI',
      preservedNotice:
        'VitalSprings u takɑrɑ gãa kɔ̃ gɛ̀rɛ. Baatonum tɔ̃yɑ kɑ AI gari u wɑ nɛn tɔnɑ.',
      analysingText: 'Gemini AI u duba...',
      analysingSub: 'U lab gbararɔ tɔ̃yɑ Baatonum sɔɔ.',
      aiUnavailable: 'AI tɔ̃yɑ kɑɑ tɛ̃',
      noAiYet: 'AI tɔ̃yɑ kɑɑ takɑrɑ wi sɔɔ',
      noAiYetBody: 'Lò Vitality bu lab tɔ̃yɑ kɑ gari duba.',
      translateBtn: 'Tɔ̃yɑ Baatonum sɔɔ',
      translating: 'A tɔ̃yɑ...',
      showOriginal: 'Takɑrɑ Gãa Mɛ',
      showTranslated: 'Baatonum Tɔ̃yɑ Mɛ',
      translatedBanner: 'Baatonum tɔ̃yɑ (takɑrɑ gãa u ǹ kpɛ̃rɛ)',
      sections: {
        about: 'Gbararɔ gari',
        keyFindings: 'Gari gɛ̀rɛ',
        abnormalValues: 'Nɔmbɑ kpãa ǹ kun mɛ kpɛ̃ɛ',
        termsExplained: 'Dɔkitaa gari tɔ̃yɑ',
        generalMeaning: 'Tɔ̃yɑ kpuro',
        questionsForDoctor: 'Lɛ̃ɛrɛ dɔkitaa sɔɔ',
        requiringReview: 'Gari dɔkitaa duba',
        missingOrUnclear: 'Gari ǹ sɑ̃',
      },
      table: {
        test: 'Gbararɔ',
        reportedValue: 'Nɔmbɑ',
        refRange: 'Sɑ̃',
        flag: 'Àmì',
      },
      reviewHeading: 'Duba gari sɔɔ kpɑ a kɔ̃ wun diru',
      reviewSub: 'Kpɛ̃rɛ gari kpuro. Wun gɛ̀rɛ u kɔ̃ gaggawa kati sɔɔ.',
      approveBtn: 'Gɛ̀rɛ & Wɑrɑ Nɛn Gari sɔɔ',
      updateApprovedBtn: 'Kpɛ̃rɛ Gari Gɛ̀rɛ',
      approvedPrefix: 'A gɛ̀rɛ',
    },
    explainer: {
      uploadHeading: 'Loda gbararɔ kpɑ AI tɔ̃yɑ',
      uploadBody: 'VitalSprings u takɑrɑ gãa kɔ̃, kpɑ Gemini AI tɔ̃yɑ Baatonum sɔɔ.',
      selectLabel: 'Wɑ takɑrɑ (PDF, JPG, PNG, WebP, TXT)',
      pickExisting: 'Ǹ kun mɛ tɔ̃yɑ gbararɔ Wãa Sɑɑ sɔɔ',
      readyToAnalyse: 'A sɔ̃ tɔ̃yɑ sɔɔ',
      openExplanation: 'Tɔ̃yɑ Mɛ',
      analyseAndExplain: 'Duba & Tɔ̃yɑ',
      noSavedRecords: 'Takɑrɑ kɑɑ. Loda gãa kpɛrɛ.',
    },
    assistant: {
      title: 'Vitality',
      welcome:
        'Maraba! Nɛn yi Vitality, VitalSprings bɔrɔru sɔ̃kɔ. Nɛ̃ kɑ wun gbararɔ lab tɔ̃yɑ, wɔrɔru kɑ dɔkitaa yɑ̃ɑ sɔ̃, kɑ dɔkitaa yeru gãa Kwara State sɔɔ wɑ.',
      connectedPrefix: 'A dɔ̃ wun gari sɔɔ',
      recordsWord: 'takɑrɑ',
      thinking: 'A bikiɑ...',
      starterHeading: 'Lɛ̃ɛrɛ sɔ̃ɔ',
      starters: [
        'Tɔ̃yɑ takɑrɑ Nɛn Wãa Sɑɑ sɔɔ',
        'HbA1c ǹ kun mɛ PCV yɛ̃ɛ Baatonum sɔɔ?',
        'Wɑrɑ lɛ̃ɛrɛ nɛɛ dɔkitaa sɔɔ',
        'Kati QR gaggawa u nɛn gari kɔ̃ ɡbɛ̃?',
      ],
      inputPlaceholder: 'Bikiɑ lab gbararɔ, dɔkitaa gari...',
      retryMessage: 'Kpɛ̃ gɔ̃',
    },
    qrCard: {
      cardSubtitle: 'Kati QR Gaggawa Bɔrɔru',
      scanInstruction: 'Duba kati QR wi kɑ fonu kɑmerɑ bu VitalSprings bɔrɔri diru mɛ.',
      heading: 'Kɔ̃ kati wi fonu sɔɔ',
      body: 'Kɔ̃ PNG fonu sɔɔ ǹ kun mɛ buga. QR duba u wun diru mɛ tɛ̃ dɔkitaa sɔɔ.',
      privacyTitle: 'Diru gɛ̀rɛ & kɔ̃ru',
      privacyBody: 'QR u nɔmbɑ wɑ kɔ̃ru kɛ̃ — u ǹ wun bɔrɔru takɑrɑ kɔ̃ QR sɔɔ.',
      linkTitle: 'QR link diru',
      openLinkBtn: 'Duba Link Kati QR',
    },
    scanner: {
      heading: 'QR Dubaaru Gaggawa',
      subtitle: 'Duba VitalSprings kati QR kɑ kɑmerɑ, loda foto, ǹ kun mɛ nɔmbɑ ID.',
      startCamera: 'Kɑmerɑ Sɔ̃',
      stopCamera: 'Kɑmerɑ Kũ',
      cameraInactive: 'Kɑmerɑ u ǹ sɔ̃. Kɑmerɑ sɔ̃ ǹ kun mɛ loda QR foto.',
      uploadQrImage: 'Loda Foto Kati QR',
      manualPlaceholder: 'VitalSprings ID / token...',
      lookupBtn: 'Wɑ',
      simulateHeading: 'QR duba demo',
      simulateSub: 'Wɑ misali kati bu gaggawa duba mɛ.',
      confirmTitle: 'Gɛ̀rɛ gaggawa wɔrɔru',
      reasonLabel: 'Sɑɑ gaggawa wɔrɔru (a kɔ̃)',
      confirmBody: 'Sɑɑ kɑ sɑɑ wɔrɔru u kɔ̃ gari sɔɔ.',
      openProfileBtn: 'Gaggawa Diru Mɛ',
    },
    emergency: {
      heading: 'Gaggawa sɑɑ sɔɔ, dɔkitaa sɔ̃ru wɑ tɛ̃',
      nationalEmergency: 'Naijiria Gaggawa',
      policeFire: 'Ọlọ́pàá / Panápaná',
      noDispatchNote: 'VitalSprings u ǹ kɑ mɔtɔ gɔ̃. Nɔmbɑ u wun fonu lò.',
      contactTitle: 'Wun gaggawa sɔ̃kɔ',
      showQrTitle: 'Kati QR bɔrɔru sɔ̃',
      showQrBody: 'Dɔkitaa duba wun kati bu allergy, yɛm, kɑ wɔrɔru mɛ.',
      guidanceTitle: 'Dɔkitaa sɔ̃ru sɑɑ',
      guidanceItems: [
        'Bɔ̃ 112 ǹ kun mɛ dɔkitaa yeru gaggawa dɑ tɛ̃.',
        'Sɔ̃ru wɑ kɔ̃ru kpɑ takɑrɑ.',
        'Kati QR VitalSprings kɔ̃ sɔ̃ dɔkitaa sɔɔ.',
        'Sɔ̃ dɔkitaa wun allergy gari tɛ̃.',
      ],
      findCentresBtn: 'Dɔkitaa Yeru Misali Ilorin',
    },
    centres: {
      searchPlaceholder: 'Wɑ dɔkitaa yeru, Tanke, GRA...',
      useLocation: 'Nɛn Yeru Lò',
      emergencyUnitOnly: 'Gaggawa yeru wɑ',
      openDirections: 'Swɑɑ Mɛ',
      call: 'Bɔ̃',
      noResults: 'Dɔkitaa yeru kɑɑ wun wɑ sɔɔ.',
    },
    profile: {
      personalDetails: 'Wun gari',
      fullName: 'Yĩsiru kpuro',
      dob: 'Mɑru sɑɑ',
      gender: 'Tɔnɑ (Akọ/Abo)',
      phone: 'Fonu nɔmbɑ',
      email: 'Ímeèlì',
      state: 'Ìpínlẹ̀',
      lga: 'LGA',
      address: 'Yeru',
      clinicalSummary: 'Bɔrɔru & gaggawa gari',
      bloodGroup: 'Blood group',
      genotype: 'Genotype',
      allergiesLabel: 'Allergy (kɔ́mà sɔɔ)',
      conditionsLabel: 'Bɔrɔru (kɔ́mà sɔɔ)',
      medicationsLabel: 'Wɔrɔru (kɔ́mà sɔɔ)',
      emergencyContact: 'Gaggawa sɔ̃kɔ',
      saveChanges: 'Kɔ̃ Kpɛ̃rɛ',
      savedMessage: 'A kɔ̃ wun gari kati QR sɔɔ.',
    },
    worker: {
      overviewTitle: 'Dɔkitaa Diru',
      demoPatients: 'Bɔrɔri demo',
      totalRecords: 'Takɑrɑ kpuro',
      allergyAlerts: 'Allergy sɔ̃ru',
      accessEvents: 'Wɔrɔru kɔ̃ru',
      registryTitle: 'Bɔrɔri diru (demo)',
      registrySub: 'Wɑ yĩsiru, VitalSprings ID, fonu, LGA.',
      searchPlaceholder: 'Wɑ bɔrɔri...',
      openProfile: 'Diru Mɛ',
      recentlyAccessed: 'Wɔrɔru tɛ̃',
      viewFullLog: 'Gari kpuro mɛ',
      backToWorkspace: 'Kpɛ̃ dɔkitaa diru',
      missingInfoTitle: 'Gari ǹ sɑ̃',
      availableRecords: 'Takɑrɑ wɑ',
    },
    qrGate: {
      heading: 'VitalSprings Kati QR Link',
      subtitle: 'Kati QR wi u dɔ̃ bɔrɔri diru gɛ̀rɛ.',
      openAsClinician: 'Gaggawa Diru Mɛ (Dɔkitaa Demo)',
      openAsPatient: 'Wɔrɔ Bɔrɔri wi (Demo)',
      backToApp: 'Dɑ VitalSprings Yeru',
      privacyNote: 'Nɔmbɑ wɑ kɔ̃ru kɛ̃. Wɔrɔru gaggawa u kɔ̃.',
    },
    auth: {
      heroTitle: 'Wun bɔrɔru gari, sɑ̃ gɛ̀rɛ gaggawa sɑɑ sɔɔ.',
      heroBody:
        'VitalSprings u lab gbararɔ, wɔrɔru takɑrɑ, allergy, kɑ gaggawa sɔ̃kɔ kɔ̃ yeru kɛ̃ Naijiria sɔɔ — Kwara State.',
      signInTab: 'Wɔrɔ',
      registerTab: 'Bɔrɔri Diru Sɑ̃',
      signInHeading: 'Wɔrɔ VitalSprings',
      signInSub: 'Wɔrɔ wun wãa sɑɑ ǹ kun mɛ demo Kwara State.',
      emailLabel: 'Ímeèlì',
      passwordLabel: 'Kalmar sirri',
      signInBtn: 'Wɔrɔ',
      quickDemoLabel: 'Demo wɔrɔ tɛ̃ (Kwara State)',
      workerDemoTitle: 'Dɔkitaa Demo Wɔrɔ',
      workerDemoSub: 'Dr. Sadiq Bello · QR gaggawa & bɔrɔri diru',
      registerHeading: 'Sɑ̃ VitalSprings diru',
      registerSub: 'A VitalSprings ID kɑ kati QR gaggawa wɑ tɛ̃.',
      registerBtn: 'Sɑ̃ Diru & Kati QR',
    },
    labels: {
      demoData: 'Demo wãa sɑɑ',
      language: 'Gari (Language)',
      sample: 'Misali',
    },
  },

  bqc: {
    nav: {
      dashboard: 'Gã́ Lɛ̀sɛ̀',
      vault: 'Lafia Kpɛ́',
      explain: 'Àbájáde Dá',
      assistant: 'Vitality',
      qrCard: 'Kati QR Lafia',
      centres: 'Asibiti Wá',
      emergency: 'Gaggawa Gwà',
      profile: 'Mà Yã̀',
      workerOverview: 'Dokita Gã́',
      workerScanner: 'QR Gɔ̃̀sĩ̀',
      workerPatients: 'Gyàɛ Wá',
      workerLogs: 'Lò Yã̀',
      signOut: 'Bɔ́',
      switchToWorker: 'Dokita (Demo)',
      switchToPatient: 'Gyàɛ (Demo)',
      uploadReportBtn: 'Loda Rahoto',
      scanQrBtn: 'Gɔ̃̀sĩ̀ QR',
      homeShort: 'Kpɛ́',
      vaultShort: 'Lafia',
      qrShort: 'QR',
      assistantShort: 'Vitality',
      overviewShort: 'Gã́',
      scanShort: 'QR',
      patientsShort: 'Gyàɛ',
      logsShort: 'Yã̀',
    },
    disclaimers: {
      medical:
        'Vitality ń kà kɛ̀n lɛ̀sɛ̀ ò lafia yã̀ gã́, ògùn ko yɑ̃ɑ sɔ̃. E gɛ̀ dokita kɛ̀ɛ̀, gɔ̃̀sĩ̀, ko ògùn kɛ̀n nàa. Ò dokita kpàkpà lɛ̀sɛ̀ tɛ̀nɛ̀ gbɛ̀kpɛ́.',
      emergency:
        'Gaggawa kà sɑɑ, ò gwà dokita gbɛ̀kpɛ́. VitalSprings ń yã̀ gã́ kɛ̃, e gɛ̀ gaggawa kɛ̀n dúró.',
      demoStorage: 'Demo burauza kpɛ́ · e gɛ̀ asibiti kpɛ́ gãa.',
      sampleDirectory:
        'Asibiti Gãa Kwara State: Tó, fonu gãa ko kɛ̀n bɑ Ilorin ko Kwara State gã́. Ò gɔ̃̀sĩ̀ yã̀ kɛ̀nɛ́ gɛ̃.',
    },
    categories: {
      'Laboratory Results': 'Gɔ̃̀sĩ̀ Lab',
      Prescriptions: 'Ògùn Takada',
      'Medical Reports': 'Lafia Rahoto',
      'Scan and Imaging Reports': 'Scan & Foto Rahoto',
      'Discharge Summaries': 'Bɔ́ Asibiti Yã̀',
      'Other Medical Documents': 'Lafia Takada Gɛ̀',
    },
    statuses: {
      verified: 'Gyàɛ gɛ̀rɛ',
      awaitingApproval: 'AI ká · Ń dò gɛ̀rɛ',
      unanalysed: 'Takada gãa · À kò dá',
      all: 'Kpàkàtà',
      noneRecorded: 'Yã̀ sàa',
      notSet: 'À kò fì',
      upcoming: 'Ń bɔ́',
    },
    greeting: {
      welcome: 'Kúàbọ̀ / Nàa sɑɑ',
      subtitle: 'Ò lafia takada ko gaggawa kati QR.',
    },
    actions: {
      uploadReport: 'Loda Rahoto',
      viewRecords: 'Mà Lafia Yã̀',
      explainReport: 'Mà Rahoto Dá',
      viewQrCard: 'Mà Kati QR',
      findCentres: 'Asibiti Wá',
      emergencyHelp: 'Gaggawa Gwà',
      scanQr: 'Gɔ̃̀sĩ̀ QR',
      searchPatients: 'Gyàɛ Wá',
      cancel: 'Gí',
      save: 'Kà',
      close: 'Kú',
      delete: 'Pà',
      retry: 'Tún kpɛ́',
      openOriginal: 'Takada Gãa',
      readAiSummary: 'AI Yã̀ Kà',
      explain: 'Dá',
      downloadOriginal: 'Gba Takada Gãa',
      printCard: 'Tẹ Kati',
      downloadPng: 'Gba Kati PNG',
      copy: 'Kwafa',
      copied: 'A kwafa',
      edit: 'Gyara',
      add: 'Fi kún',
      send: 'Gɔ̃',
      clearChat: 'Pà gari',
    },
    dashboard: {
      vitalSpringsId: 'Nɔmbɑ VitalSprings',
      profileCompletion: 'Yã̀ gbɑ̃',
      allDetailsRecorded: 'Gaggawa yã̀ kpàkàtà a kà.',
      qrReadyTitle: 'Ó ṣetán gaggawa gɔ̃̀sĩ̀',
      qrCardHeading: 'Kati QR Gaggawa',
      openFullCard: 'Kati Kpàkàtà',
      bloodGroup: 'Àrù (Blood Group)',
      storedRecords: 'Takada kà',
      verifiedByYou: 'Ò gɛ̀rɛ',
      awaitingReview: 'Ń dò gɔ̃̀sĩ̀',
      upcomingVisits: 'Dokita ń bɔ́',
      quickActions: 'Kɛ̀n Kíákíá',
      recentReports: 'Rahoto gãa',
      openVault: 'Lafia Kpɛ́',
      noReportsYet: 'Rahoto sàa',
      emergencyInfo: 'Gaggawa yã̀',
      allergies: 'Allergy',
      conditions: 'Gyàɛ',
      medications: 'Ògùn',
      emergencyContact: 'Gaggawa gwà',
      upcomingAppointments: 'Dokita yɑ̃ɑ ń bɔ́',
      noAppointments: 'Yɑ̃ɑ sàa. Dà Fi kún.',
      assistantPromptTitle: 'Ò de lɛ̃ɛrɛ lab rahoto ko ògùn sɔ̃?',
      assistantPromptBody: 'Bí Vitality ń kà ò lab rahoto dá, ògùn ko yɑ̃ɑ sɔ̃, ko asibiti gãa wá.',
      openAssistant: 'Vitality',
    },
    vault: {
      intro: 'Kà PDF, lab foto, ko ògùn takada kpɛ́ kɛ̃. Takada gãa e kà AI yã̀ lɛ̀sɛ̀.',
      closeUploader: 'Kú Loda Kpɛ́',
      uploadHeading: 'Loda lafia takada',
      dropHint: 'Fi rahoto dɔ̃, ko yan fayil',
      storedHint: 'A kà burauza gã́ (demo) — takada gãa kò kpɛ̃rɛ',
      reportTitle: 'Rahoto tó *',
      category: 'Sɔɔ *',
      reportDate: 'Rahoto sɑɑ',
      facilityName: 'Asibiti / lab tó',
      saveToVault: 'Kà Lafia Kpɛ́',
      saving: 'Ń kà...',
      searchPlaceholder: 'Wá tó, asibiti, sɔɔ...',
      cardsView: 'Kati',
      timelineView: 'Sɑɑ',
      noMatches: 'Yã̀ sàa ò wá gã́',
      deleteConfirmTitle: 'Pà takada dɔ̃?',
      deleteConfirmBody: 'Rahoto ko takada gãa ń pà.',
    },
    modal: {
      originalDocTab: 'Takada Gãa',
      aiTab: 'AI Yã̀ & Gɔ̃̀sĩ̀',
      reanalyse: 'Tún AI gɔ̃̀sĩ̀',
      explainWithAi: 'Dá kɑ Gemini AI',
      preservedNotice: 'VitalSprings e takada gãa kà. Bokobaru yã̀ ko AI yã̀ ń nɛn tɔnɑ.',
      analysingText: 'Gemini AI ń gɔ̃̀sĩ̀...',
      analysingSub: 'Ń lab rahoto dá Bokobaru gã́.',
      aiUnavailable: 'AI yã̀ sàa',
      noAiYet: 'AI yã̀ sàa takada dɔ̃',
      noAiYetBody: 'Lò Vitality ń lab rahoto dá ko gɔ̃̀sĩ̀.',
      translateBtn: 'Túmọ̀ Bokobaru',
      translating: 'Ń túmọ̀...',
      showOriginal: 'Takada Gãa',
      showTranslated: 'Bokobaru Yã̀',
      translatedBanner: 'Bokobaru yã̀ (takada gãa kò kpɛ̃rɛ)',
      sections: {
        about: 'Rahoto yã̀',
        keyFindings: 'Yã̀ kpàkpà',
        abnormalValues: 'Nɔmbɑ kpãa ko kɛ́ɛ́',
        termsExplained: 'Dokita yã̀ dá',
        generalMeaning: 'Yã̀ kpàkàtà',
        questionsForDoctor: 'Lɛ̃ɛrɛ dokita',
        requiringReview: 'Yã̀ dokita gɔ̃̀sĩ̀',
        missingOrUnclear: 'Yã̀ kò ṣe kedere',
      },
      table: {
        test: 'Gɔ̃̀sĩ̀',
        reportedValue: 'Nɔmbɑ',
        refRange: 'Ìwọ̀n',
        flag: 'Àmì',
      },
      reviewHeading: 'Gɔ̃̀sĩ̀ yã̀ kà ò kpɛ́',
      reviewSub: 'Gyara yã̀. Ò gɛ̀rɛ ń lo gaggawa kati.',
      approveBtn: 'Gɛ̀rɛ & Fi kún Mà Yã̀',
      updateApprovedBtn: 'Gyara Yã̀ Gɛ̀rɛ',
      approvedPrefix: 'A gɛ̀rɛ',
    },
    explainer: {
      uploadHeading: 'Loda rahoto AI dá',
      uploadBody: 'VitalSprings ń takada gãa kà, Gemini AI dá Bokobaru gã́.',
      selectLabel: 'Yan takada (PDF, JPG, PNG, WebP, TXT)',
      pickExisting: 'Ko dá rahoto Lafia Kpɛ́ gã́',
      readyToAnalyse: 'Ó ṣetán',
      openExplanation: 'AI Yã̀',
      analyseAndExplain: 'Gɔ̃̀sĩ̀ & Dá',
      noSavedRecords: 'Takada sàa. Loda dɔ̃.',
    },
    assistant: {
      title: 'Vitality',
      welcome:
        'Kúàbọ̀! Mà ń Vitality, lafia gwà VitalSprings. Mà kà ò lab rahoto dá, ògùn ko dokita yɑ̃ɑ sɔ̃, ko asibiti gãa Kwara State wá.',
      connectedPrefix: 'A so ò yã̀',
      recordsWord: 'takada',
      thinking: 'Ń bikiɑ...',
      starterHeading: 'Lɛ̃ɛrɛ ò lè gbìyànjú',
      starters: [
        'Dá takada mà Lafia Kpɛ́ gã́',
        'HbA1c ko PCV ń mí Bokobaru?',
        'Fi lɛ̃ɛrɛ gúnnin dokita',
        'Kati QR gaggawa e mà yã̀ kà báwo?',
      ],
      inputPlaceholder: 'Bí lab rahoto, dokita yã̀...',
      retryMessage: 'Tún gɔ̃',
    },
    qrCard: {
      cardSubtitle: 'Kati QR Gaggawa Lafia',
      scanInstruction: 'Gɔ̃̀sĩ̀ kati QR dɔ̃ kɑ fonu kɑmerɑ VitalSprings gyàɛ kpɛ́.',
      heading: 'Kà kati dɔ̃ fonu gã́',
      body: 'Kà PNG fonu gã́ ko buga. QR gɔ̃̀sĩ̀ ń ò kpɛ́ dokita.',
      privacyTitle: 'Link & kà',
      privacyBody: 'QR de token kɛ̃ — e gɛ̀ lafia takada kà QR gã́.',
      linkTitle: 'QR link',
      openLinkBtn: 'Gɔ̃̀sĩ̀ Link QR',
    },
    scanner: {
      heading: 'QR Gɔ̃̀sĩ̀ Gaggawa',
      subtitle: 'Gɔ̃̀sĩ̀ VitalSprings QR kɑ kɑmerɑ, loda foto, ko nɔmbɑ ID.',
      startCamera: 'Kɑmerɑ Bẹ̀rẹ̀',
      stopCamera: 'Kɑmerɑ Kú',
      cameraInactive: 'Kɑmerɑ kò ṣiṣẹ́. Bẹ̀rẹ̀ ko loda foto QR.',
      uploadQrImage: 'Loda Foto Kati QR',
      manualPlaceholder: 'VitalSprings ID / token...',
      lookupBtn: 'Wá',
      simulateHeading: 'QR gɔ̃̀sĩ̀ demo',
      simulateSub: 'Yan misali kati gaggawa gɔ̃̀sĩ̀.',
      confirmTitle: 'Gɛ̀rɛ gaggawa lò',
      reasonLabel: 'Sɑɑ gaggawa lò (a kà)',
      confirmBody: 'Sɑɑ ko yã̀ ń kà.',
      openProfileBtn: 'Gaggawa Kpɛ́',
    },
    emergency: {
      heading: 'Gaggawa kà sɑɑ, ò gwà gbɛ̀kpɛ́',
      nationalEmergency: 'Naijiria Gaggawa',
      policeFire: 'Ọlọ́pàá / Panápaná',
      noDispatchNote: 'VitalSprings e gɛ̀ mɔtɔ gɔ̃. Nɔmbɑ ń ò fonu lò.',
      contactTitle: 'Ò gaggawa gwà',
      showQrTitle: 'Kati QR lafia hàn',
      showQrBody: 'Dokita gɔ̃̀sĩ̀ allergy, àrù, ko ògùn.',
      guidanceTitle: 'Gaggawa sɑɑ',
      guidanceItems: [
        'Bɔ̃ 112 ko ò asibiti gbɛ̀kpɛ́.',
        'Gí dúró takada wá.',
        'Kati QR VitalSprings ṣetán.',
        'Sɔ̃ dokita allergy.',
      ],
      findCentresBtn: 'Asibiti Misali Ilorin',
    },
    centres: {
      searchPlaceholder: 'Wá asibiti, Tanke, GRA...',
      useLocation: 'Mà Yeru',
      emergencyUnitOnly: 'Gaggawa yeru',
      openDirections: 'Ọ̀nà',
      call: 'Bɔ̃',
      noResults: 'Asibiti sàa ò wá.',
    },
    profile: {
      personalDetails: 'Ò yã̀',
      fullName: 'Tó kpàkàtà',
      dob: 'Mɑru sɑɑ',
      gender: 'Tɔnɑ',
      phone: 'Fonu',
      email: 'Ímeèlì',
      state: 'Ìpínlẹ̀',
      lga: 'LGA',
      address: 'Yeru',
      clinicalSummary: 'Lafia & gaggawa yã̀',
      bloodGroup: 'Blood group',
      genotype: 'Genotype',
      allergiesLabel: 'Allergy (kɔ́mà)',
      conditionsLabel: 'Gyàɛ (kɔ́mà)',
      medicationsLabel: 'Ògùn (kɔ́mà)',
      emergencyContact: 'Gaggawa gwà',
      saveChanges: 'Kà Gyara',
      savedMessage: 'A kà ò yã̀ kati QR.',
    },
    worker: {
      overviewTitle: 'Dokita Gã́',
      demoPatients: 'Gyàɛ demo',
      totalRecords: 'Takada kpàkàtà',
      allergyAlerts: 'Allergy yã̀',
      accessEvents: 'Lò kà',
      registryTitle: 'Gyàɛ diru (demo)',
      registrySub: 'Wá tó, VitalSprings ID, fonu, LGA.',
      searchPlaceholder: 'Wá gyàɛ...',
      openProfile: 'Kpɛ́',
      recentlyAccessed: 'Lò gãa',
      viewFullLog: 'Yã̀ kpàkàtà',
      backToWorkspace: 'Dokita gã́',
      missingInfoTitle: 'Yã̀ sàa',
      availableRecords: 'Takada wà',
    },
    qrGate: {
      heading: 'VitalSprings QR Link',
      subtitle: 'Kati QR dɔ̃ ń lo gyàɛ kpɛ́.',
      openAsClinician: 'Gaggawa Kpɛ́ (Dokita Demo)',
      openAsPatient: 'Wɔlé Gyàɛ (Demo)',
      backToApp: 'VitalSprings Kpɛ́',
      privacyNote: 'Token kɛ̃ wà link dɔ̃. Gaggawa lò ń kà.',
    },
    auth: {
      heroTitle: 'Ò lafia yã̀, ṣe kedere gaggawa kà sɑɑ.',
      heroBody:
        'VitalSprings ń lab rahoto, ògùn takada, allergy, ko gaggawa gwà kà kpɛ́ kɛ̃ Naijiria — Kwara State.',
      signInTab: 'Wɔlé',
      registerTab: 'Se Gyàɛ Kpɛ́',
      signInHeading: 'Wɔlé VitalSprings',
      signInSub: 'Wɔlé Lafia Kpɛ́ ko demo Kwara State.',
      emailLabel: 'Ímeèlì',
      passwordLabel: 'Kalmar sirri',
      signInBtn: 'Wɔlé',
      quickDemoLabel: 'Demo wɔlé (Kwara State)',
      workerDemoTitle: 'Dokita Demo',
      workerDemoSub: 'Dr. Sadiq Bello · QR gaggawa & gyàɛ',
      registerHeading: 'Se VitalSprings kpɛ́',
      registerSub: 'Ò VitalSprings ID ko kati QR gaggawa gba.',
      registerBtn: 'Se Kpɛ́ & Kati QR',
    },
    labels: {
      demoData: 'Demo kpɛ́',
      language: 'Èdè',
      sample: 'Misali',
    },
  },

  ff: {
    nav: {
      dashboard: 'Hello Mawngo',
      vault: 'Suudu Cellal',
      explain: 'Firo Ciimtol',
      assistant: 'Vitality',
      qrCard: 'Kayit QR Cellal',
      centres: 'Yiylo Opitaal',
      emergency: 'Ballal Caɗeele',
      profile: 'Kabaruuji Am',
      workerOverview: 'Hello Doktoor',
      workerScanner: 'Ƴeewndo QR',
      workerPatients: 'Yiylo Ñawɓe',
      workerLogs: 'Asli Naatgol',
      signOut: 'Yaltu',
      switchToWorker: 'Doktoor (Demo)',
      switchToPatient: 'Ñawɗo (Demo)',
      uploadReportBtn: 'Lood Ciimtol',
      scanQrBtn: 'Ƴeew QR',
      homeShort: 'Galle',
      vaultShort: 'Cellal',
      qrShort: 'QR',
      assistantShort: 'Vitality',
      overviewShort: 'Hello',
      scanShort: 'QR',
      patientsShort: 'Ñawɓe',
      logsShort: 'Asli',
    },
    disclaimers: {
      medical:
        'Vitality ina walla ma faamde kabaruuji cellal e siftinde lekɗe e njilluuji doktoor. Nde lomtataa wasiya doktoor, ƴeewndo, walla safaara. Yewtu e doktoor cellal keɓtinaaɗo sahaa kala.',
      emergency:
        'E sahaa caɗeele mawɗe, ɗaɓɓu ballal doktoor jooni. VitalSprings ko kuutorgal kabaruuji tan, fotaani leelinde safaara caɗeele.',
      demoStorage: 'Moftirde demo e burauza · wonaa moftirde opitaal goonga.',
      sampleDirectory:
        'Opitaaluuji Goonga Diiwaan Kwara: Inɗe opitaaluuji, adires, tonngooɗe telefoŋ goonga e golle maɓɓe. Noddu ngam tabitinde waktu.',
    },
    categories: {
      'Laboratory Results': 'Njeñtudi Lab',
      Prescriptions: 'Winndannde Lekki',
      'Medical Reports': 'Ciimtol Cellal',
      'Scan and Imaging Reports': 'Ciimtol Scan e Natal',
      'Discharge Summaries': 'Ciimtol Yaltugol Opitaal',
      'Other Medical Documents': 'Winndande Cellal Goɗɗe',
    },
    statuses: {
      verified: 'Ñawɗo jaɓii',
      awaitingApproval: 'AI yaltinii · Eɗo fadi jaɓgol',
      unanalysed: 'Winndannde asli · Firaaka tawo',
      all: 'Fof',
      noneRecorded: 'Alaa ko winndaa',
      notSet: 'Winndaaka',
      upcoming: 'Garooji',
    },
    greeting: {
      welcome: 'A jaɓɓaama',
      subtitle: 'Suudu kabaruuji cellal maa e kayit QR caɗeele.',
    },
    actions: {
      uploadReport: 'Lood Ciimtol Cellal',
      viewRecords: 'Ƴeew Kabaruuji Am',
      explainReport: 'Firo Ciimtol Am',
      viewQrCard: 'Ƴeew Kayit QR Am',
      findCentres: 'Yiylo Opitaal',
      emergencyHelp: 'Ballal Caɗeele',
      scanQr: 'Ƴeew QR Ñawɗo',
      searchPatients: 'Yiylo Ñawɓe',
      cancel: 'Haaytu',
      save: 'Moftu',
      close: 'Uddu',
      delete: 'Momtu',
      retry: 'Fuɗɗito',
      openOriginal: 'Ƴeew Asli',
      readAiSummary: 'Tar Firo AI',
      explain: 'Firo',
      downloadOriginal: 'Aawto Asli',
      printCard: 'Muccit Kayit',
      downloadPng: 'Aawto Kayit PNG',
      copy: 'Nattu',
      copied: 'Nattaama',
      edit: 'Waylu',
      add: 'Ɓeydu',
      send: 'Neldu',
      clearChat: 'Momtu yeewtere',
    },
    dashboard: {
      vitalSpringsId: 'Tonngoode VitalSprings',
      profileCompletion: 'Timmugol kabaruuji',
      allDetailsRecorded: 'Kabaruuji caɗeele fof mbinndaama.',
      qrReadyTitle: 'Ina hebli ngam ƴeewndo caɗeele',
      qrCardHeading: 'Kayit QR Caɗeele',
      openFullCard: 'Uddit Kayit Fof',
      bloodGroup: 'Fedde Ƴiiƴam',
      storedRecords: 'Winndande moftaaɗe',
      verifiedByYou: 'Ko njaɓ-ɗaa',
      awaitingReview: 'Eɗo fadi ƴeewndo',
      upcomingVisits: 'Njilluuji doktoor garooji',
      quickActions: 'Golle Jaaɓɗe',
      recentReports: 'Ciimtol cellal ɓadtiiɗe',
      openVault: 'Uddit Suudu Cellal',
      noReportsYet: 'Alaa ciimtol cellal tawo',
      emergencyInfo: 'Kabaruuji caɗeele',
      allergies: 'Allergy',
      conditions: 'Ñawuuji',
      medications: 'Lekɗe',
      emergencyContact: 'Tonngoode caɗeele',
      upcomingAppointments: 'Teddungal doktoor garooji',
      noAppointments: 'Alaa yeewtere doktoor tawo. Dobo Ɓeydu ngam winndude.',
      assistantPromptTitle: 'Aɗa yiɗi siftorde lekɗe walla firo lab?',
      assistantPromptBody:
        'Naamno Vitality yo firo konnguɗi doktoor, sifto lekɗe e njilluuji doktoor, walla hol ma opitaal goonga.',
      openAssistant: 'Uddit Vitality',
    },
    vault: {
      intro:
        'Moftu PDF, natale lab, e winndande lekki e nokku gooto. Winndande asliije ina moftee sahaa kala e sara firo AI.',
      closeUploader: 'Uddu Loodirde',
      uploadHeading: 'Lood winndannde cellal',
      dropHint: 'Wat ciimtol maa ɗoo, walla dobo ngam suɓaade fayil',
      storedHint: 'Moftaa e burauza maa (demo) — winndannde asli waylataake',
      reportTitle: 'Tiitoonde ciimtol *',
      category: 'Fannu *',
      reportDate: 'Ñalngu ciimtol',
      facilityName: 'Innde opitaal / lab',
      saveToVault: 'Moftu e Suudu Cellal',
      saving: 'Eɗo mofta...',
      searchPlaceholder: 'Yiylo tiitoonde, opitaal, fannu, walla fayil...',
      cardsView: 'Kayite',
      timelineView: 'Sahaa',
      noMatches: 'Alaa ciimtol jahdugol e njiylawu maa',
      deleteConfirmTitle: 'Momtu ngol ciimtol cellal?',
      deleteConfirmBody: 'Ciimtol ngol e fayil asli momtete haa abada.',
    },
    modal: {
      originalDocTab: 'Winndannde Asli',
      aiTab: 'Firo AI & Ƴeewndo',
      reanalyse: 'Fuɗɗito ƴeewndo AI',
      explainWithAi: 'Firo e Gemini AI',
      preservedNotice:
        'VitalSprings ina reena winndannde cellal asli maa. Firo Fulfulde e firo AI ko ceertuɗi.',
      analysingText: 'Gemini AI ina ƴeewa ciimtol...',
      analysingSub: 'Eɗo taro njeñtudi lab e ɗemngal Fulfulde.',
      aiUnavailable: 'Firo AI heɓaaka jooni',
      noAiYet: 'Firo AI waɗaaka tawo e ndee winndannde',
      noAiYetBody: 'Huutoro Vitality ngam firde konnguɗi doktoor e kollirde limle lab.',
      translateBtn: 'Firo Ciimtol e Fulfulde',
      translating: 'Eɗo fira...',
      showOriginal: 'Ƴeew Asli',
      showTranslated: 'Ƴeew Firo Fulfulde',
      translatedBanner: 'Firo Fulfulde (winndannde asli waylataake)',
      sections: {
        about: 'Ko ciimtol ngol woni heen',
        keyFindings: 'Geɗe mawɗe',
        abnormalValues: 'Limle toowɗe walla lesɗe',
        termsExplained: 'Konnguɗi doktoor firaaɗi',
        generalMeaning: 'Ko ɗum firti e kuuɓal',
        questionsForDoctor: 'Naamne ngam doktoor maa',
        requiringReview: 'Kabaruuji potɗi ƴeewndo doktoor',
        missingOrUnclear: 'Kabaruuji ɗi laaɓtaani',
      },
      table: {
        test: 'Ƴeewndo',
        reportedValue: 'Njeñtudi',
        refRange: 'Safa',
        flag: 'Maande',
      },
      reviewHeading: 'Ƴeew kabaruuji ko adii nde moftataa e profile maa',
      reviewSub: 'Waylu kala ko feewaani. Ko njaɓ-ɗaa naatata e kayit caɗeele maa.',
      approveBtn: 'Jaɓ & Ɓeydu e Kabaruuji Am',
      updateApprovedBtn: 'Waylu Kabaruuji Jaɓaaɗi',
      approvedPrefix: 'Jaɓaama',
    },
    explainer: {
      uploadHeading: 'Lood ciimtol kesol ngam firde',
      uploadBody: 'VitalSprings ina mofta asli maa, caggal ɗum Gemini AI fira ɗum e Fulfulde.',
      selectLabel: 'Suɓo winndannde cellal (PDF, JPG, PNG, WebP, TXT)',
      pickExisting: 'Walla firo ciimtol gonngol e Suudu Cellal maa',
      readyToAnalyse: 'Ina hebli ngam firde',
      openExplanation: 'Uddit Firo',
      analyseAndExplain: 'Ƴeew & Firo',
      noSavedRecords: 'Alaa winndande tawo. Lood gootel dow.',
    },
    assistant: {
      title: 'Vitality',
      welcome:
        'A jaɓɓaama! Ko mi Vitality, ballitoowo cellal maa e VitalSprings. Miɗo waawi firde njeñtudi lab, siftinde lekɗe e njilluuji doktoor maa, e hollude ma opitaal Kwara goonga so caɗeele mawɗe ngari.',
      connectedPrefix: 'Ina jokki e kabaruuji maa',
      recordsWord: 'winndande',
      thinking: 'Eɗo miija...',
      starterHeading: 'Naamne baawɗe wallude',
      starters: [
        'Reen ko woni e Suudu Cellal am',
        'Ko HbA1c walla PCV woni e Fulfulde?',
        'Wallu am heblude naamne 4 ngam doktoor am',
        'Hol no kayit QR caɗeele reenata sirlu am?',
      ],
      inputPlaceholder: 'Naamno ko faati e lab, konnguɗi doktoor, walla njillu...',
      retryMessage: 'Fuɗɗito neldude',
    },
    qrCard: {
      cardSubtitle: 'Kayit QR Caɗeele Cellal',
      scanInstruction: 'Ƴeew kayit QR oo e kamera telefoŋ ngam udditde profile VitalSprings ñawɗo oo.',
      heading: 'Moftu kayit maa walla muccit ɗum',
      body: 'Moftu PNG e telefoŋ maa walla muccit. Ƴeewndo QR ina uddita profile maa jaawngo ngam doktoor.',
      privacyTitle: 'Jokkol & reenngo sirlu',
      privacyBody: 'Kayit QR ina jogii tonngoode tan — wonaa kabaruuji cellal maa e nder QR.',
      linkTitle: 'Jokkol QR maa',
      openLinkBtn: 'Ƴeew Jokkol QR',
    },
    scanner: {
      heading: 'Ƴeewndo QR Caɗeele',
      subtitle: 'Ƴeew kayit QR VitalSprings e kamera, lood natal kayit, walla naatnu tonngoode ID.',
      startCamera: 'Fuɗɗo Kamera',
      stopCamera: 'Dartin Kamera',
      cameraInactive: 'Kamera gollaani. Fuɗɗo kamera walla lood natal QR.',
      uploadQrImage: 'Lood Natal Kayit QR',
      manualPlaceholder: 'Walla VitalSprings ID / token...',
      lookupBtn: 'Yiylo',
      simulateHeading: 'Ƴeewndo QR demo',
      simulateSub: 'Suɓo kayit yeru ngam ƴeewde caɗeele tawa alaa kamera.',
      confirmTitle: 'Jaɓ naatgol caɗeele',
      reasonLabel: 'Sabaabu naatgol caɗeele (ina winndee)',
      confirmBody: 'Ngol naatgol demo ina winndee e sahaa e sabaabu maa.',
      openProfileBtn: 'Uddit Profile Caɗeele',
    },
    emergency: {
      heading: 'E caɗeele nguurndam, ɗaɓɓu ballal jooni',
      nationalEmergency: 'Caɗeele Leñol Naajeeriya',
      policeFire: 'Polis / Daɗndo',
      noDispatchNote: 'VitalSprings neldataa ambulance. Tonngooɗe dow ɗee kuutortoo ko telefoŋ maa.',
      contactTitle: 'Tonngoode caɗeele maa',
      showQrTitle: 'Hollu kayit QR cellal maa',
      showQrBody: 'Doktoor ƴeewa kayit maa ngam yiyde allergy, fedde ƴiiƴam, e lekɗe maa.',
      guidanceTitle: 'Nde ngoni e ɗaɓɓude ballal',
      guidanceItems: [
        'Noddu 112 walla yah opitaal caɗeele ɓurɗo ɓadtaade.',
        'Woto leelin yahdu ngam yiylaade winndande.',
        'Heblu kayit QR VitalSprings maa ngam doktoor.',
        'Haalan doktoor jooni ko faati e allergy maa.',
      ],
      findCentresBtn: 'Yiylo Opitaaluuji Yeruuji to Ilorin',
    },
    centres: {
      searchPlaceholder: 'Yiylo innde opitaal, Tanke, GRA...',
      useLocation: 'Huutoro Nokku Am',
      emergencyUnitOnly: 'Fannu caɗeele ina woodi',
      openDirections: 'Uddit Laawol',
      call: 'Noddu',
      noResults: 'Alaa opitaal yeru jahdugol e njiylawu maa.',
    },
    profile: {
      personalDetails: 'Kabaruuji neɗɗo',
      fullName: 'Innde timmunde',
      dob: 'Ñalngu jibinannde',
      gender: 'Gorko / Debbo',
      phone: 'Tonngoode telefoŋ',
      email: 'Iimeel',
      state: 'Diiwaan',
      lga: 'LGA',
      address: 'Hoɗorde',
      clinicalSummary: 'Tonngol cellal & caɗeele',
      bloodGroup: 'Fedde ƴiiƴam',
      genotype: 'Genotype',
      allergiesLabel: 'Allergy (seerndu e comma)',
      conditionsLabel: 'Ñawuuji (seerndu e comma)',
      medicationsLabel: 'Lekɗe (seerndu e comma)',
      emergencyContact: 'Tonngoode caɗeele',
      saveChanges: 'Moftu Baylugol',
      savedMessage: 'Kabaruuji maa moftaama e kayit QR.',
    },
    worker: {
      overviewTitle: 'Hello Doktoor',
      demoPatients: 'Ñawɓe demo',
      totalRecords: 'Winndande fof',
      allergyAlerts: 'Allergy',
      accessEvents: 'Naatgol binndaaɗi',
      registryTitle: 'Doggol ñawɓe (demo)',
      registrySub: 'Yiylo innde, VitalSprings ID, telefoŋ, walla LGA.',
      searchPlaceholder: 'Yiylo ñawɓe...',
      openProfile: 'Uddit Profile',
      recentlyAccessed: 'Profile ɓadtiiɗi udditeede',
      viewFullLog: 'Ƴeew asli fof',
      backToWorkspace: 'Rutto hello doktoor',
      missingInfoTitle: 'Kabaruuji ɗi timmaani',
      availableRecords: 'Winndande gonɗe',
    },
    qrGate: {
      heading: 'Jokkol Kayit QR VitalSprings',
      subtitle: 'Ngol QR ina jokki e profile ñawɗo les oo.',
      openAsClinician: 'Uddit Profile Caɗeele (Doktoor Demo)',
      openAsPatient: 'Naatno wonde Oo Ñawɗo (Demo)',
      backToApp: 'Yah Hello Mawngo VitalSprings',
      privacyNote: 'Ko tonngoode tan woni e ngol jokkol. Naatgol caɗeele ina winndee.',
    },
    auth: {
      heroTitle: 'Asli cellal maa, laaɓɗo e sahaa caɗeele.',
      heroBody:
        'VitalSprings ina mofta njeñtudi lab, winndande lekki, allergy, e tonngoode caɗeele to Naajeeriya — fuɗɗoraade Diiwaan Kwara.',
      signInTab: 'Naatu',
      registerTab: 'Sos Konto Ñawɗo',
      signInHeading: 'Naatu VitalSprings',
      signInSub: 'Naatu Suudu Cellal maa walla ƴeew yeru Diiwaan Kwara.',
      emailLabel: 'Iimeel',
      passwordLabel: 'Konngol sirlu',
      signInBtn: 'Naatu',
      quickDemoLabel: 'Naatgol demo jaawngol (Kwara State)',
      workerDemoTitle: 'Naatgol Doktoor (Demo)',
      workerDemoSub: 'Dr. Sadiq Bello · QR caɗeele & ñawɓe',
      registerHeading: 'Sos profile VitalSprings maa',
      registerSub: 'Ma heɓ VitalSprings ID e kayit QR caɗeele jooni.',
      registerBtn: 'Sos Konto & Kayit QR',
    },
    labels: {
      demoData: 'Moftirde demo',
      language: 'Ɗemngal',
      sample: 'Yeru',
    },
  },
};
