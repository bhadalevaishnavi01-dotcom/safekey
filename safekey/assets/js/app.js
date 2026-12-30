const TRANSLATIONS = {
    en: {
        pageTitle: 'SafeKey | Digital Emergency Card',
        home: 'Home', howItWorks: 'How it works', features: 'Features',
        login: 'Log in', register: 'Register', logout: 'Sign Out',
        eyebrow: '✦ BE PREPARED. STAY CONNECTED.',
        heroTitleMain: 'Help can start with a simple ', heroTitleAccent: 'scan.',
        heroDesc: 'SafeKey is a digital emergency card that helps a trusted person find important, user-approved information when family members may not be nearby.',
        createSafeKey: 'Create your SafeKey →', alreadyRegistered: 'Already registered? Log in',
        trustLine: '✓ Easy to access  ·  ✓ User-controlled details  ·  ✓ QR-based',
        cardBadge: 'SAFEKEY • EMERGENCY CARD', cardTitle: 'Emergency Profile',
        cardDesc: 'Medical notes and trusted contacts, organized in one place.', qrAccess: '▦ QR ACCESS',
        howHeading: 'How SafeKey Works', howSub: 'Three simple steps to create a digital emergency card.',
        step1Title: 'Create an Account', step1Desc: 'Register or log in to access your SafeKey dashboard.',
        step2Title: 'Add Information', step2Desc: 'Enter important medical details and trusted emergency contacts.',
        step3Title: 'Generate QR Code', step3Desc: 'Create a QR-based emergency card for quick access.',
        featuresHeading: 'What SafeKey Includes', featuresSub: 'Important information organized in one simple digital profile.',
        feat1Title: 'Medical Information', feat1Desc: 'Record medical conditions, allergies and medication notes.',
        feat2Title: 'Emergency Contacts', feat2Desc: 'Keep trusted contact details together in one place.',
        feat3Title: 'QR Emergency Card', feat3Desc: 'Use a QR code as a quick entry point to the emergency profile.',
        privacyTitle: 'Your information matters.',
        privacyDesc: 'SafeKey is designed around user-controlled information. Only share details you choose and have permission to use.',
        getStarted: 'Get Started',
        registerHeading: 'Create Your Account', registerSub: 'Register to create your personal SafeKey emergency profile.',
        loginHeading: 'Welcome Back', loginSub: 'Log in to access your SafeKey dashboard.',
        nameLabel: 'Full Name', emailLabel: 'Email Address', passwordLabel: 'Password',
        confirmPasswordLabel: 'Confirm Password', haveAccount: 'Already have an account?',
        noAccount: 'New to SafeKey?', createAccountLink: 'Create an account',
        dashTitle: 'SafeKey Dashboard', dashSub: 'Manage your digital emergency profile.',
        tabPatient: '👤 Patient Profile', tabMedical: '✚ Medical Information',
        tabContacts: '☎ Emergency Contacts', tabInstructions: '▤ Emergency Instructions',
        tabProvider: '⚕ Healthcare Provider', tabDocs: '▧ Medical Documents',
        tabQR: '▦ QR Emergency Card', tabPrivacy: '♧ Privacy and Security',
        tabManage: '⚙ Profile Management', tabEmergency: '🚨 Emergency Mode',
        profileDesc: 'Enter the basic details of the person whose emergency card is being created.',
        ageLabel: 'Age', bloodLabel: 'Blood Group', cityLabel: 'City', saveProfile: 'Save & Continue',
        medicalDesc: 'Add relevant health information that you choose to share.',
        conditionsLabel: 'Medical Conditions', allergiesLabel: 'Allergies',
        medicationLabel: 'Current Medication / Notes', saveMedical: 'Save & Continue',
        contactsDesc: 'Add a trusted person who may be contacted in an emergency.',
        contactNameLabel: 'Contact Name', relationLabel: 'Relationship', phoneLabel: 'Phone Number *',
        contact2NameLabel: 'Second Contact (optional)', contact2PhoneLabel: 'Second Contact Number',
        saveContacts: 'Save & Continue',
        instructionsDesc: 'Add short, clear information that may help a responder. Do not replace professional medical advice.',
        instructionsLabel: 'Instructions / Support Needs', saveInstructions: 'Save & Continue',
        providerDesc: 'Optional details for a doctor, clinic, or healthcare provider.',
        providerNameLabel: 'Provider / Doctor Name', clinicLabel: 'Clinic / Hospital',
        saveProvider: 'Save & Continue',
        docsDesc: 'Choose files to attach to your emergency profile.',
        selectDocsLabel: 'Select documents (PDF or image)', noFiles: 'No files selected.',
        docsNotice: 'Documents are listed on your emergency card; ensure storage permissions match your deployment.',
        saveAndGenerateQR: 'Save & Generate QR Code',
        qrDesc: 'Your QR code links to your live emergency profile. Editing and saving updates the card without changing the QR code.',
        qrNotice: 'Permanent QR link active: scanning opens your latest saved emergency details.',
        qrHint: 'Scan to open the live emergency profile.', refreshQR: 'Verify QR Code',
        printCard: 'Print Card', emergencyPreview: 'Emergency card preview',
        qrPreviewDesc: 'This QR code stays the same even after you edit your medical info or contacts.',
        editProfile: 'Edit Profile',
        privacyPanelDesc: 'SafeKey makes sharing intentional and controlled.',
        priv1: 'Share only information you choose and have permission to use.',
        priv2: 'Public QR links load server-stored profile details.',
        priv3: 'Use authenticated sessions and HTTPS in production.',
        priv4: 'Update your profile anytime without reprinting your QR card.',
        priv5: 'Changes save directly to your backend database.',
        manageDesc: 'Review your public link and manage your session.',
        manageNotice: 'Saved changes update your database immediately.',
        returnHome: 'Return to Home',
        emergencyDesc: 'Quick responder summary shown when validation or saving needs attention.',
        emergencyQuickTitle: '🚨 Emergency Quick View',
        emergencyEmpty: 'Complete your profile to display selected details here.',
        emergencyDisclaimer: 'If someone needs urgent help, contact local emergency services. SafeKey is an information card, not an emergency service.',
        printQuick: 'Print Quick View',
        footer: '© 2026 SafeKey | Digital Emergency Card'
    },
    hi: {
        pageTitle: 'SafeKey | डिजिटल इमरजेंसी कार्ड',
        home: 'होम', howItWorks: 'यह कैसे काम करता है', features: 'विशेषताएं',
        login: 'लॉग इन', register: 'रजिस्टर', logout: 'साइन आउट',
        eyebrow: '✦ तैयार रहें। जुड़े रहें।',
        heroTitleMain: 'मदत एक साधारण ', heroTitleAccent: 'स्कैन से शुरू हो सकती है।',
        heroDesc: 'SafeKey एक डिजिटल इमरजेंसी कार्ड है जो परिवार के पास न होने पर विश्वसनीय लोगों को ज़रूरी जानकारी दिखाता है।',
        createSafeKey: 'अपना SafeKey बनाएं →', alreadyRegistered: 'पहले से पंजीकृत हैं? लॉग इन करें',
        trustLine: '✓ आसान पहुंच  ·  ✓ यूज़र-नियंत्रित विवरण  ·  ✓ QR आधारित',
        cardBadge: 'SAFEKEY • इमरजेंसी कार्ड', cardTitle: 'इमरजेंसी प्रोफ़ाइल',
        cardDesc: 'मेडिकल नोट्स और भरोसेमंद संपर्क एक जगह।', qrAccess: '▦ QR एक्सेस',
        howHeading: 'SafeKey कैसे काम करता है', howSub: 'डिजिटल इमरजेंसी कार्ड बनाने के तीन आसान चरण।',
        step1Title: 'अकाउंट बनाएं', step1Desc: 'डैशबोर्ड खोलने के लिए रजिस्टर या लॉग इन करें।',
        step2Title: 'जानकारी जोड़ें', step2Desc: 'महत्वपूर्ण मेडिकल विवरण और भरोसेमंद संपर्क दर्ज करें।',
        step3Title: 'QR कोड बनाएं', step3Desc: 'त्वरित उपयोग के लिए QR कार्ड बनाएं।',
        featuresHeading: 'SafeKey में क्या शामिल है', featuresSub: 'एक सरल डिजिटल प्रोफ़ाइल में व्यवस्थित जानकारी।',
        feat1Title: 'मेडिकल जानकारी', feat1Desc: 'बीमारियां, एलर्जी और दवाइयों के नोट्स दर्ज करें।',
        feat2Title: 'इमरजेंसी संपर्क', feat2Desc: 'भरोसेमंद संपर्क विवरण एक जगह रखें।',
        feat3Title: 'QR इमरजेंसी कार्ड', feat3Desc: 'इमरजेंसी प्रोफ़ाइल खोलने के लिए QR कोड का उपयोग करें।',
        privacyTitle: 'आपकी जानकारी महत्वपूर्ण है।',
        privacyDesc: 'SafeKey यूज़र-नियंत्रित जानकारी पर आधारित है। केवल वही विवरण साझा करें जिसकी अनुमति हो।',
        getStarted: 'शुरू करें',
        registerHeading: 'अपना अकाउंट बनाएं', registerSub: 'अपनी SafeKey इमरजेंसी प्रोफ़ाइल बनाने के लिए रजिस्टर करें।',
        loginHeading: 'वापसी पर स्वागत है', loginSub: 'अपना SafeKey डैशबोर्ड खोलने के लिए लॉग इन करें।',
        nameLabel: 'पूरा नाम', emailLabel: 'ईमेल पता', passwordLabel: 'पासवर्ड',
        confirmPasswordLabel: 'पासवर्ड की पुष्टि करें', haveAccount: 'पहले से अकाउंट है?',
        noAccount: 'SafeKey पर नए हैं?', createAccountLink: 'अकाउंट बनाएं',
        dashTitle: 'SafeKey डैशबोर्ड', dashSub: 'अपनी डिजिटल इमरजेंसी प्रोफ़ाइल प्रबंधित करें।',
        tabPatient: '👤 मरीज़ प्रोफ़ाइल', tabMedical: '✚ मेडिकल जानकारी',
        tabContacts: '☎ इमरजेंसी संपर्क', tabInstructions: '▤ इमरजेंसी निर्देश',
        tabProvider: '⚕ हेल्थकेयर प्रदाता', tabDocs: '▧ मेडिकल दस्तावेज़',
        tabQR: '▦ QR इमरजेंसी कार्ड', tabPrivacy: '♧ गोपनीयता और सुरक्षा',
        tabManage: '⚙ प्रोफ़ाइल प्रबंधन', tabEmergency: '🚨 इमरजेंसी मोड',
        profileDesc: 'जिस व्यक्ति का कार्ड बन रहा है उसकी मूल जानकारी दर्ज करें।',
        ageLabel: 'उम्र', bloodLabel: 'ब्लड ग्रुप', cityLabel: 'शहर', saveProfile: 'सहेजें और आगे बढ़ें',
        medicalDesc: 'साझा करने योग्य स्वास्थ्य जानकारी जोड़ें।',
        conditionsLabel: 'मेडिकल स्थितियां', allergiesLabel: 'एलर्जी',
        medicationLabel: 'वर्तमान दवाइयां / नोट्स', saveMedical: 'सहेजें और आगे बढ़ें',
        contactsDesc: 'आपातकाल में संपर्क करने योग्य भरोसेमंद व्यक्ति जोड़ें।',
        contactNameLabel: 'संपर्क का नाम', relationLabel: 'संबंध', phoneLabel: 'फ़ोन नंबर *',
        contact2NameLabel: 'दूसरा संपर्क (वैकल्पिक)', contact2PhoneLabel: 'दूसरा फ़ोन नंबर',
        saveContacts: 'सहेजें और आगे बढ़ें',
        instructionsDesc: 'मदद करने वालों के लिए संक्षिप्त और स्पष्ट जानकारी दें।',
        instructionsLabel: 'निर्देश / सहायता आवश्यकताएं', saveInstructions: 'सहेजें और आगे बढ़ें',
        providerDesc: 'डॉक्टर या क्लिनिक का वैकल्पिक विवरण।',
        providerNameLabel: 'डॉक्टर / प्रदाता का नाम', clinicLabel: 'क्लिनिक / अस्पताल',
        saveProvider: 'सहेजें और आगे बढ़ें',
        docsDesc: 'अपलोड इंटरफ़ेस दिखाने के लिए फ़ाइलें चुनें।',
        selectDocsLabel: 'दस्तावेज़ चुनें (PDF या इमेज)', noFiles: 'कोई फ़ाइल चुनी नहीं गई।',
        docsNotice: 'दस्तावेज़ आपके इमरजेंसी कार्ड पर दिखेंगे।',
        saveAndGenerateQR: 'सहेजें और QR कोड बनाएं',
        qrDesc: 'आपका QR कोड लाइव इमरजेंसी प्रोफ़ाइल से जुड़ा है। संपादन करने पर QR नहीं बदलता।',
        qrNotice: 'स्थायी QR लिंक सक्रिय: स्कैन करने पर नवीनतम जानकारी दिखती है।',
        qrHint: 'लाइव इमरजेंसी प्रोफ़ाइल देखने के लिए स्कैन करें।', refreshQR: 'QR कोड सत्यापित करें',
        printCard: 'कार्ड प्रिंट करें', emergencyPreview: 'इमरजेंसी कार्ड प्रीव्यू',
        qrPreviewDesc: 'जानकारी बदलने पर भी यह QR कोड वही रहता है।',
        editProfile: 'प्रोफ़ाइल संपादित करें',
        privacyPanelDesc: 'जानकारी साझा करना नियंत्रित और सुरक्षित है।',
        priv1: 'केवल अनुमति वाली जानकारी साझा करें।',
        priv2: 'सार्वजनिक QR लिंक सर्वर डेटा लोड करता है।',
        priv3: 'प्रोडक्शन में सुरक्षित सत्र और HTTPS उपयोग करें।',
        priv4: 'QR बदले बिना कभी भी प्रोफ़ाइल अपडेट करें।',
        priv5: 'बदलाव सीधे डेटाबेस में सहेजे जाते हैं।',
        manageDesc: 'पब्लिक लिंक देखें और सत्र प्रबंधित करें।',
        manageNotice: 'सहेजे गए बदलाव तुरंत डेटाबेस में अपडेट होते हैं।',
        returnHome: 'होम पर लौटें',
        emergencyDesc: 'सत्यापन या सेव त्रुटि होने पर दिखने वाला त्वरित दृश्य।',
        emergencyQuickTitle: '🚨 इमरजेंसी क्विक व्यू',
        emergencyEmpty: 'विवरण दिखाने के लिए प्रोफ़ाइल पूरी करें।',
        emergencyDisclaimer: 'तातडीच्या मदतीसाठी स्थानिक आपातकालीन सेवाओं से संपर्क करें।',
        printQuick: 'क्विक व्यू प्रिंट करें',
        footer: '© 2026 SafeKey | डिजिटल इमरजेंसी कार्ड'
    },
    mr: {
        pageTitle: 'SafeKey | डिजिटल आपत्कालीन कार्ड',
        home: 'मुख्यपृष्ठ', howItWorks: 'हे कसे कार्य करते', features: 'वैशिष्ट्ये',
        login: 'लॉग इन', register: 'नोंदणी', logout: 'साइन आउट',
        eyebrow: '✦ तयार राहा. जोडलेले राहा.',
        heroTitleMain: 'मदत एका सोप्या ', heroTitleAccent: 'स्कॅनने सुरू होऊ शकते.',
        heroDesc: 'SafeKey हे डिजिटल आपत्कालीन कार्ड आहे जे कुटुंब जवळ नसताना विश्वासार्ह व्यक्तींना आवश्यक माहिती दाखवते.',
        createSafeKey: 'तुमचे SafeKey तयार करा →', alreadyRegistered: 'आधीच नोंदणी केली आहे? लॉग इन करा',
        trustLine: '✓ सहज उपलब्ध  ·  ✓ वापरकर्ता-नियंत्रित माहिती  ·  ✓ QR आधारित',
        cardBadge: 'SAFEKEY • आपत्कालीन कार्ड', cardTitle: 'आपत्कालीन प्रोफाइल',
        cardDesc: 'वैद्यकीय नोंदी आणि विश्वासार्ह संपर्क एकाच ठिकाणी.', qrAccess: '▦ QR प्रवेश',
        howHeading: 'SafeKey कसे कार्य करते', howSub: 'डिजिटल आपत्कालीन कार्ड तयार करण्याचे तीन सोपे टप्पे.',
        step1Title: 'खाते तयार करा', step1Desc: 'डॅशबोर्ड उघडण्यासाठी नोंदणी करा किंवा लॉग इन करा.',
        step2Title: 'माहिती जोडा', step2Desc: 'महत्त्वाची वैद्यकीय माहिती आणि विश्वासार्ह संपर्क भरा.',
        step3Title: 'QR कोड तयार करा', step3Desc: 'त्वरित वापरासाठी QR कार्ड तयार करा.',
        featuresHeading: 'SafeKey मध्ये काय आहे', featuresSub: 'एका सोप्या डिजिटल प्रोफाइलमध्ये माहिती.',
        feat1Title: 'वैद्यकीय माहिती', feat1Desc: 'आजार, ॲलर्जी आणि औषधांच्या नोंदी ठेवा.',
        feat2Title: 'आपत्कालीन संपर्क', feat2Desc: 'विश्वासार्ह संपर्क एकाच ठिकाणी ठेवा.',
        feat3Title: 'QR आपत्कालीन कार्ड', feat3Desc: 'आपत्कालीन प्रोफाइलसाठी QR कोड वापरा.',
        privacyTitle: 'तुमची माहिती महत्त्वाची आहे.',
        privacyDesc: 'SafeKey वापरकर्ता-नियंत्रित माहितीवर आधारित आहे. परवानगी असलेलीच माहिती शेअर करा.',
        getStarted: 'सुरू करा',
        registerHeading: 'तुमचे खाते तयार करा', registerSub: 'तुमचे SafeKey आपत्कालीन प्रोफाइल तयार करण्यासाठी नोंदणी करा.',
        loginHeading: 'पुन्हा स्वागत आहे', loginSub: 'SafeKey डॅशबोर्ड उघडण्यासाठी लॉग इन करा.',
        nameLabel: 'पूर्ण नाव', emailLabel: 'ईमेल पत्ता', passwordLabel: 'पासवर्ड',
        confirmPasswordLabel: 'पासवर्डची पुष्टी करा', haveAccount: 'आधीच खाते आहे?',
        noAccount: 'SafeKey वर नवीन आहात?', createAccountLink: 'खाते तयार करा',
        dashTitle: 'SafeKey डॅशबोर्ड', dashSub: 'तुमचे डिजिटल आपत्कालीन प्रोफाइल व्यवस्थापित करा.',
        tabPatient: '👤 रुग्ण प्रोफाइल', tabMedical: '✚ वैद्यकीय माहिती',
        tabContacts: '☎ आपत्कालीन संपर्क', tabInstructions: '▤ आपत्कालीन सूचना',
        tabProvider: '⚕ आरोग्य सेवा प्रदाता', tabDocs: '▧ वैद्यकीय कागदपत्रे',
        tabQR: '▦ QR आपत्कालीन कार्ड', tabPrivacy: '♧ गोपनीयता आणि सुरक्षा',
        tabManage: '⚙ प्रोफाइल व्यवस्थापन', tabEmergency: '🚨 आपत्कालीन मोड',
        profileDesc: 'ज्या व्यक्तीचे कार्ड तयार करायचे आहे तिची मूलभूत माहिती भरा.',
        ageLabel: 'वय', bloodLabel: 'रक्तगट', cityLabel: 'शहर', saveProfile: 'जतन करा आणि पुढे जा',
        medicalDesc: 'शेअर करायची आरोग्य माहिती जोडा.',
        conditionsLabel: 'वैद्यकीय स्थिती', allergiesLabel: 'ॲलर्जी',
        medicationLabel: 'सध्याची औषधे / नोंदी', saveMedical: 'जतन करा आणि पुढे जा',
        contactsDesc: 'आपत्कालीन परिस्थितीत संपर्क साधता येईल अशी व्यक्ती जोडा.',
        contactNameLabel: 'संपर्काचे नाव', relationLabel: 'नाते', phoneLabel: 'फोन नंबर *',
        contact2NameLabel: 'दुसरा संपर्क (ऐच्छिक)', contact2PhoneLabel: 'दुसरा फोन नंबर',
        saveContacts: 'जतन करा आणि पुढे जा',
        instructionsDesc: 'मदत करणाऱ्यांसाठी थोडक्यात आणि स्पष्ट माहिती द्या.',
        instructionsLabel: 'सूचना / मदतीच्या गरजा', saveInstructions: 'जतन करा आणि पुढे जा',
        providerDesc: 'डॉक्टर किंवा क्लिनिकचा ऐच्छिक तपशील.',
        providerNameLabel: 'डॉक्टर / प्रदात्याचे नाव', clinicLabel: 'क्लिनिक / रुग्णालय',
        saveProvider: 'जतन करा आणि पुढे जा',
        docsDesc: 'अपलोड इंटरफ़ेस दाखवण्यासाठी फाइल्स निवडा.',
        selectDocsLabel: 'कागदपत्रे निवडा (PDF किंवा इमेज)', noFiles: 'कोणतीही फाइल निवडलेली नाही.',
        docsNotice: 'कागदपत्रे तुमच्या आपत्कालीन कार्डवर दिसतील.',
        saveAndGenerateQR: 'जतन करा आणि QR कोड तयार करा',
        qrDesc: 'तुमचा QR कोड थेट आपत्कालीन प्रोफाइलशी जोडलेला आहे. संपादनानंतरही QR बदलत नाही.',
        qrNotice: 'कायमस्वरूपी QR लिंक सक्रिय: स्कॅन केल्यावर नवीनतम माहिती दिसते.',
        qrHint: 'थेट आपत्कालीन प्रोफाइल पाहण्यासाठी स्कॅन करा.', refreshQR: 'QR कोड तपासा',
        printCard: 'कार्ड प्रिंट करा', emergencyPreview: 'आपत्कालीन कार्ड झलक',
        qrPreviewDesc: 'माहिती बदलल्यानंतरही हा QR कोड तोच राहतो.',
        editProfile: 'प्रोफाइल संपादित करा',
        privacyPanelDesc: 'माहिती शेअर करणे नियंत्रित आणि सुरक्षित आहे.',
        priv1: 'परवानगी असलेलीच माहिती शेअर करा.',
        priv2: 'सार्वजनिक QR लिंक सर्व्हर डेटा लोड करते.',
        priv3: 'प्रोडक्शनमध्ये सुरक्षित सत्र आणि HTTPS वापरा.',
        priv4: 'QR न बदलता कधीही प्रोफाइल अद्यतनित करा.',
        priv5: 'बदलाव थेट डेटाबेसमध्ये जतन होतात.',
        manageDesc: 'पब्लिक लिंक तपासा आणि सत्र व्यवस्थापित करा.',
        manageNotice: 'जतन केलेले बदल लगेच डेटाबेसमध्ये अपडेट होतात.',
        returnHome: 'मुख्यपृष्ठावर परत जा',
        emergencyDesc: 'त्रुटी किंवा पडताळणीवेळी दिसणारे त्वरित दृश्य.',
        emergencyQuickTitle: '🚨 आपत्कालीन त्वरित दृश्य',
        emergencyEmpty: 'माहिती दाखवण्यासाठी प्रोफाइल पूर्ण करा.',
        emergencyDisclaimer: 'तातडीच्या मदतीसाठी स्थानिक आपत्कालीन सेवांशी संपर्क साधा.',
        printQuick: 'त्वरित दृश्य प्रिंट करा',
        footer: '© 2026 SafeKey | डिजिटल आपत्कालीन कार्ड'
    }
};

const PROFILE_TAB_ORDER = [
    'patient',
    'medical',
    'contacts',
    'instructions',
    'provider',
    'documents',
    'qr'
];

let currentPublicToken = localStorage.getItem('safekey_public_token') || '';
let lastSavedProfile = null;

function setLanguage(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    localStorage.setItem('safekey_lang', lang);
    document.documentElement.lang = lang;

    const sel = document.getElementById('langSelect');
    if (sel) sel.value = lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (dict[key] !== undefined) el.textContent = dict[key];
    });
}

function showPage(name, anchorSelector = '') {
    document.querySelectorAll('.page').forEach((p) => p.classList.remove('active'));
    const target = document.getElementById(name) || document.getElementById('home');
    if (target) target.classList.add('active');

    if (anchorSelector) {
        const el = document.querySelector(anchorSelector);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
            return;
        }
    }
    window.scrollTo(0, 0);
}

function openTab(tabName, btnEl) {
    document.querySelectorAll('.dashpanel').forEach((panel) => panel.classList.remove('active'));
    document.querySelectorAll('.sidebtn').forEach((btn) => btn.classList.remove('active'));

    const panel = document.getElementById(`tab-${tabName}`) || document.getElementById(tabName);
    if (panel) panel.classList.add('active');

    const btn = btnEl || document.querySelector(`.sidebtn[data-tab="${tabName}"]`);
    if (btn) btn.classList.add('active');

    if (tabName === 'qr') makeQR();
    if (tabName === 'emergency') updateEmergencySummary();
}

function getCurrentTabName() {
    const activePanel = document.querySelector('.dashpanel.active');
    if (!activePanel || !activePanel.id) return 'patient';
    return activePanel.id.replace(/^tab-/, '');
}

function collectProfileData() {
    const fileInput = document.getElementById('medicalFiles') || document.getElementById('medicalDoc');
    const files = fileInput && fileInput.files ? Array.from(fileInput.files).map((f) => f.name) : [];

    return {
        name: document.getElementById('patientName')?.value.trim() || '',
        age: document.getElementById('patientAge')?.value.trim() || '',
        blood: document.getElementById('patientBlood')?.value || '',
        city: document.getElementById('patientCity')?.value.trim() || '',
        careGroup: document.getElementById('careGroup')?.value || '',
        pickupCode: document.getElementById('pickupCode')?.value.trim() || '',
        mobilitySupport: document.getElementById('mobilitySupport')?.value.trim() || '',
        conditions: document.getElementById('medicalConditions')?.value.trim() || '',
        allergies: document.getElementById('medicalAllergies')?.value.trim() || '',
        medication: document.getElementById('medicalMedication')?.value.trim() || '',
        contact1Name: document.getElementById('contact1Name')?.value.trim() || '',
        contact1Relation: document.getElementById('contact1Relation')?.value.trim() || '',
        contact1Phone: document.getElementById('contact1Phone')?.value.trim() || '',
        contact2Name: document.getElementById('contact2Name')?.value.trim() || '',
        contact2Phone: document.getElementById('contact2Phone')?.value.trim() || '',
        instructions: document.getElementById('emergencyInstructions')?.value.trim() || '',
        providerName: document.getElementById('providerName')?.value.trim() || '',
        providerPhone: document.getElementById('providerPhone')?.value.trim() || '',
        providerClinic: document.getElementById('providerClinic')?.value.trim() || '',
        documents: files
    };
}

function populateProfileForm(p) {
    if (!p) return;
    const setVal = (id, v) => {
        const el = document.getElementById(id);
        if (el && v !== undefined && v !== null) el.value = v;
    };
    setVal('patientName', p.patient_name ?? p.name ?? '');
    setVal('patientAge', p.patient_age ?? p.age ?? '');
    setVal('patientBlood', p.patient_blood ?? p.blood_group ?? p.blood ?? '');
    setVal('patientCity', p.patient_city ?? p.city ?? '');
    setVal('careGroup', p.care_group ?? p.careGroup ?? '');
    setVal('pickupCode', p.pickup_code ?? p.pickupCode ?? '');
    setVal('mobilitySupport', p.mobility_support ?? p.mobilitySupport ?? '');
    setVal('medicalConditions', p.medical_conditions ?? p.conditions ?? '');
    setVal('medicalAllergies', p.medical_allergies ?? p.allergies ?? '');
    setVal('medicalMedication', p.medical_medication ?? p.medications ?? p.medication ?? '');
    setVal('contact1Name', p.contact1_name ?? p.contact1Name ?? '');
    setVal('contact1Relation', p.contact1_relation ?? p.contact1Relation ?? '');
    setVal('contact1Phone', p.contact1_phone ?? p.contact1Phone ?? '');
    setVal('contact2Name', p.contact2_name ?? p.contact2Name ?? '');
    setVal('contact2Phone', p.contact2_phone ?? p.contact2Phone ?? '');
    setVal('emergencyInstructions', p.emergency_instructions ?? p.instructions ?? '');
    setVal('providerName', p.provider_name ?? p.providerName ?? '');
    setVal('providerPhone', p.provider_phone ?? p.providerPhone ?? '');
    setVal('providerClinic', p.provider_clinic ?? p.providerClinic ?? '');
}

function validateStep(tabName, data, strict = false) {
    if (strict && tabName === 'patient' && !data.name) {
        return 'Please enter the patient full name before saving.';
    }
    if (strict && tabName === 'contacts' && !data.contact1Phone) {
        return 'Please enter the primary emergency phone number before saving.';
    }
    return '';
}

function updateEmergencySummary(sourceData) {
    const d = sourceData || lastSavedProfile || collectProfileData();
    const box = document.getElementById('emergencySummary');
    if (!box) return;

    const lines = [];
    if (d.name) lines.push(`Name: ${d.name}`);
    if (d.age) lines.push(`Age: ${d.age}`);
    if (d.blood) lines.push(`Blood Group: ${d.blood}`);
    if (d.city) lines.push(`City: ${d.city}`);
    if (d.careGroup) lines.push(`Profile Category: ${d.careGroup}`);
    if (d.pickupCode) lines.push(`Pickup / Authorization Note: ${d.pickupCode}`);
    if (d.mobilitySupport) lines.push(`Mobility / Memory Support: ${d.mobilitySupport}`);
    if (d.allergies) lines.push(`Allergies: ${d.allergies}`);
    if (d.conditions) lines.push(`Conditions: ${d.conditions}`);
    if (d.contact1Name || d.contact1Phone) lines.push(`Contact 1: ${d.contact1Name} (${d.contact1Phone})`);
    if (d.instructions) lines.push(`Instructions: ${d.instructions}`);
    if (currentPublicToken) lines.push(`QR Link: ${getPublicEmergencyUrl()}`);

    box.innerHTML = lines.length
        ? lines.map((x) => `<div>${x}</div>`).join('')
        : 'Complete your profile to display selected details here.';
}

function getPublicEmergencyUrl() {
    const customBase = (localStorage.getItem('safekey_qr_base') || '').trim().replace(/\/+$/, '');
    const base = customBase
        ? new URL('./public/emergency.php', `${customBase}/`)
        : new URL('./public/emergency.php', window.location.href);

    if (currentPublicToken) {
        base.searchParams.set('token', currentPublicToken);
    }
    return base.toString();
}

function makeQR() {
    const container = document.getElementById('dashboardQR') || document.getElementById('qrcode');
    const verifyStatus = document.getElementById('qrVerifyStatus');
    if (!container) return;
    container.innerHTML = '';

    if (typeof QRCode === 'undefined') {
        container.textContent = 'QR library unavailable. Check internet/script access.';
        if (verifyStatus) verifyStatus.textContent = 'QR verification failed.';
        return;
    }

    const qrUrl = currentPublicToken
        ? getPublicEmergencyUrl()
        : window.location.href;

    new QRCode(container, { text: qrUrl, width: 180, height: 180 });

    const linkEl = document.getElementById('qrPublicLink') || document.getElementById('qrUrlText');
    if (linkEl) {
        linkEl.textContent = qrUrl;
        if (linkEl.tagName === 'A') linkEl.href = qrUrl;
    }
    if (verifyStatus) {
        verifyStatus.textContent = currentPublicToken
            ? 'QR verified (permanent token active).'
            : 'QR generated (save profile to bind a token).';
    }
    updateEmergencySummary();
}

function downloadQRCode() {
    const container = document.getElementById('dashboardQR') || document.getElementById('qrcode');
    if (!container) return;
    const canvas = container.querySelector('canvas');
    const img = container.querySelector('img');
    const dataUrl = canvas ? canvas.toDataURL('image/png') : img?.src;
    if (!dataUrl) return;

    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `safekey-qr-${currentPublicToken || 'card'}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
}

function applyQrBaseOverride() {
    const input = document.getElementById('qrBaseOverride');
    const status = document.getElementById('qrBaseStatus');
    const val = (input?.value || '').trim().replace(/\/+$/, '');
    if (val) {
        localStorage.setItem('safekey_qr_base', val);
    } else {
        localStorage.removeItem('safekey_qr_base');
    }
    makeQR();
    if (status) status.textContent = val ? 'Updated' : 'Reset';
}

function openEmergencyDetails() {
    updateEmergencySummary();
    openTab('emergency', document.querySelector('.sidebtn[data-tab="emergency"]'));
}

async function loadExistingProfile() {
    try {
        const res = await fetch('api/get_profile.php', { credentials: 'same-origin' });
        if (!res.ok) return;
        const json = await res.json();
        const profile = json.profile || json.data || json;
        if (profile && (profile.public_token || profile.token)) {
            currentPublicToken = String(profile.public_token || profile.token);
            localStorage.setItem('safekey_public_token', currentPublicToken);
        }
        if (profile && (profile.patient_name || profile.name || profile.contact1_phone)) {
            populateProfileForm(profile);
            lastSavedProfile = collectProfileData();
        }
    } catch {
        // Optional endpoint; ignore if absent
    }
}

async function saveProfile(options = {}) {
    const stayOnTab = Boolean(options.stayOnTab);
    const strictValidation = Boolean(options.strictValidation);
    const currentTab = getCurrentTabName();
    const data = collectProfileData();
    const activePanel = document.getElementById(`tab-${currentTab}`);
    const status = activePanel?.querySelector('.status') || document.getElementById('saveStatus');

    const validationError = validateStep(currentTab, data, strictValidation);
    if (validationError) {
        if (status) status.textContent = validationError;
        openEmergencyDetails();
        return { ok: false, message: validationError };
    }

    if (status) status.textContent = 'Saving...';

    let savedOk = false;
    let errorMsg = '';

    try {
        const res = await fetch('api/save_profile.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
            credentials: 'same-origin'
        });
        const result = await res.json();
        savedOk = Boolean(result.ok);
        const returnedToken = result.public_token || result.token || result.profile?.public_token;
        if (returnedToken && !currentPublicToken) {
            currentPublicToken = String(returnedToken);
            localStorage.setItem('safekey_public_token', currentPublicToken);
        }
        if (!savedOk) {
            errorMsg = result.message || result.error || 'Could not save profile.';
        }
    } catch {
        errorMsg = 'Could not reach server to save profile.';
    }

    if (!savedOk) {
        if (status) status.textContent = errorMsg;
        openEmergencyDetails();
        return { ok: false, message: errorMsg };
    }

    lastSavedProfile = data;
    if (status) status.textContent = 'Saved!';

    if (stayOnTab) {
        makeQR();
        return { ok: true };
    }

    if (currentTab === 'documents') {
        openTab('qr', document.querySelector('.sidebtn[data-tab="qr"]'));
        makeQR();
        return { ok: true };
    }

    const idx = PROFILE_TAB_ORDER.indexOf(currentTab);
    const nextTab = (idx >= 0 && idx < PROFILE_TAB_ORDER.length - 1)
        ? PROFILE_TAB_ORDER[idx + 1]
        : 'qr';

    openTab(nextTab, document.querySelector(`.sidebtn[data-tab="${nextTab}"]`));
    return { ok: true };
}

async function saveField(btn) {
    const field = btn?.closest('.field');
    const status = field?.querySelector('.field-status');
    if (status) status.textContent = 'Saving...';
    if (btn) btn.disabled = true;

    try {
        const result = await saveProfile({ stayOnTab: true, strictValidation: false });
        if (status) status.textContent = result?.ok ? 'Saved' : (result?.message || 'Failed');
    } catch {
        if (status) status.textContent = 'Failed';
    } finally {
        if (btn) btn.disabled = false;
    }
}

function logout() {
    currentPublicToken = '';
    localStorage.removeItem('safekey_public_token');
    fetch('api/logout.php', { method: 'POST', credentials: 'same-origin' }).catch(() => {});
    showPage('home');
}

document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('safekey_lang') || 'en';
    setLanguage(savedLang);

    const qrBaseInput = document.getElementById('qrBaseOverride');
    if (qrBaseInput) {
        qrBaseInput.value = localStorage.getItem('safekey_qr_base') || '';
    }

    const fileInput = document.getElementById('medicalFiles') || document.getElementById('medicalDoc');
    const fileList = document.getElementById('fileList');
    if (fileInput && fileList) {
        fileInput.addEventListener('change', () => {
            fileList.textContent = fileInput.files.length
                ? Array.from(fileInput.files).map((f) => f.name).join(', ')
                : 'No files selected.';
        });
    }

    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('regName')?.value.trim() || '';
            const email = document.getElementById('regEmail')?.value.trim() || '';
            const pass = document.getElementById('regPassword')?.value || '';
            const confirm = document.getElementById('regConfirm')?.value || '';
            const status = document.getElementById('registerStatus');

            if (pass !== confirm) {
                if (status) status.textContent = 'Passwords do not match.';
                return;
            }
            if (status) status.textContent = 'Creating account...';

            try {
                const res = await fetch('api/register.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email, password: pass }),
                    credentials: 'same-origin'
                });
                const result = await res.json();
                if (result.ok) {
                    if (status) status.textContent = 'Account created. Opening dashboard...';
                    await loadExistingProfile();
                    showPage('dashboard');
                    openTab('patient', document.querySelector('.sidebtn[data-tab="patient"]'));
                    return;
                }
                if (status) status.textContent = result.message || result.error || 'Registration failed.';
            } catch {
                if (status) status.textContent = 'Could not reach server to register.';
            }
        });
    }

    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail')?.value.trim() || '';
            const password = document.getElementById('loginPassword')?.value || '';
            const status = document.getElementById('loginStatus');
            if (status) status.textContent = 'Signing in...';

            try {
                const res = await fetch('api/login.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password }),
                    credentials: 'same-origin'
                });
                const result = await res.json();
                if (result.ok) {
                    if (status) status.textContent = 'Signed in.';
                    await loadExistingProfile();
                    showPage('dashboard');
                    openTab('patient', document.querySelector('.sidebtn[data-tab="patient"]'));
                    return;
                }
                if (status) status.textContent = result.message || result.error || 'Login failed.';
            } catch {
                if (status) status.textContent = 'Could not reach server to sign in.';
            }
        });
    }

    loadExistingProfile();
});