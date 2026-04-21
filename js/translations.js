// =====================
// TRANSLATIONS MODULE
// =====================
const TRANSLATIONS = {
  en: {
    dashTitle: "Good Day, Farmer! 🌾",
    dashSubtitle: "Here's your farm status for today",
    statCrops: "Active Crops",
    statAlerts: "Alerts Today",
    statIrrigation: "Irrigation",
    statTemp: "Temperature",
    wcTitle: "Weather Update",
    dcTitle: "Today's Actions",
    acTitle: "Crop Alerts",
    qdTitle: "Quick Diagnosis",
    qdPrompt: "Upload a crop photo for instant diagnosis",
    diagTitle: "🔬 Crop Diagnosis",
    diagSubtitle: "Upload a photo of your crop to detect disease",
    upHead: "Drop your crop photo here",
    upSub: "or click to browse · JPG, PNG, WEBP",
    csLabel: "Select Crop Type:",
    rpText: "Upload a photo to see diagnosis results",
    advTitle: "🌦️ Smart Advisory",
    advSubtitle: "Weather-based recommendations for your farm",
    chatTitle: "💬 AI Farming Assistant",
    chatSubtitle: "Ask anything about your crops in your language",
    decTitle: "📊 Decision Support System",
    decSubtitle: "Actionable recommendations for your farm right now",
    qsTitle: "💡 Quick Questions",
    langInfoTitle: "🌍 Language Support",
    langInfoText: "Type in your language. I understand English, Hindi, Telugu, Tamil, Kannada, Malayalam, Marathi, and Punjabi!",
    loaderText: "Analyzing your crop...",
    welcomeMsg: "Namaste! I am AgriSense AI. Ask me anything about your crops, soil, weather, or farming.",
    quickQuestions: [
      "Which fertilizer for rice?",
      "How to treat yellowing leaves?",
      "When to irrigate cotton?",
      "Pest control for tomato?",
      "Best time to sow wheat?"
    ]
  },
  hi: {
    dashTitle: "नमस्ते, किसान भाई! 🌾",
    dashSubtitle: "आज आपके खेत की स्थिति",
    statCrops: "सक्रिय फसलें",
    statAlerts: "आज की चेतावनी",
    statIrrigation: "सिंचाई",
    statTemp: "तापमान",
    wcTitle: "मौसम अपडेट",
    dcTitle: "आज के कार्य",
    acTitle: "फसल अलर्ट",
    qdTitle: "त्वरित निदान",
    qdPrompt: "तुरंत निदान के लिए फसल की तस्वीर अपलोड करें",
    diagTitle: "🔬 फसल रोग निदान",
    diagSubtitle: "रोग पहचानने के लिए अपनी फसल की तस्वीर अपलोड करें",
    upHead: "यहाँ फसल की तस्वीर डालें",
    upSub: "या ब्राउज़ करने के लिए क्लिक करें · JPG, PNG",
    csLabel: "फसल का प्रकार चुनें:",
    rpText: "निदान देखने के लिए तस्वीर अपलोड करें",
    advTitle: "🌦️ स्मार्ट सलाह",
    advSubtitle: "मौसम आधारित आपके खेत की सिफारिशें",
    chatTitle: "💬 AI कृषि सहायक",
    chatSubtitle: "अपनी भाषा में फसल के बारे में कुछ भी पूछें",
    decTitle: "📊 निर्णय सहायता प्रणाली",
    decSubtitle: "अभी आपके खेत के लिए कार्य योग्य सिफारिशें",
    qsTitle: "💡 त्वरित प्रश्न",
    langInfoTitle: "🌍 भाषा समर्थन",
    langInfoText: "अपनी भाषा में टाइप करें।",
    loaderText: "आपकी फसल का विश्लेषण हो रहा है...",
    welcomeMsg: "नमस्ते! मैं AgriSense AI हूँ। फसल, मिट्टी, मौसम या खेती के बारे में कुछ भी पूछें।",
    quickQuestions: [
      "धान के लिए कौन सी खाद?",
      "पत्ते पीले होने का इलाज?",
      "कपास में सिंचाई कब करें?",
      "टमाटर में कीट नियंत्रण?",
      "गेहूं बोने का सही समय?"
    ]
  },
  te: {
    dashTitle: "నమస్కారం, రైతు సోదరా! 🌾",
    dashSubtitle: "ఈ రోజు మీ వ్యవసాయ స్థితి",
    statCrops: "పంటలు",
    statAlerts: "హెచ్చరికలు",
    statIrrigation: "నీటిపారుదల",
    statTemp: "ఉష్ణోగ్రత",
    wcTitle: "వాతావరణ నవీకరణ",
    dcTitle: "నేటి చర్యలు",
    acTitle: "పంట హెచ్చరికలు",
    qdTitle: "త్వరిత రోగ నిర్ధారణ",
    qdPrompt: "తక్షణ నిర్ధారణకు పంట ఫోటో అప్‌లోడ్ చేయండి",
    diagTitle: "🔬 పంట రోగ నిర్ధారణ",
    diagSubtitle: "వ్యాధిని గుర్తించడానికి మీ పంట ఫోటో అప్‌లోడ్ చేయండి",
    upHead: "ఇక్కడ పంట ఫోటో వేయండి",
    upSub: "లేదా బ్రౌజ్ చేయడానికి క్లిక్ చేయండి · JPG, PNG",
    csLabel: "పంట రకం ఎంచుకోండి:",
    rpText: "ఫలితాలు చూడడానికి ఫోటో అప్‌లోడ్ చేయండి",
    advTitle: "🌦️ స్మార్ట్ సలహా",
    advSubtitle: "వాతావరణ ఆధారిత మీ వ్యవసాయ సిఫార్సులు",
    chatTitle: "💬 AI వ్యవసాయ సహాయకుడు",
    chatSubtitle: "మీ భాషలో పంటల గురించి ఏదైనా అడగండి",
    decTitle: "📊 నిర్ణయ మద్దతు వ్యవస్థ",
    decSubtitle: "ఇప్పుడే చర్య తీసుకోవలసిన సిఫార్సులు",
    qsTitle: "💡 త్వరిత ప్రశ్నలు",
    langInfoTitle: "🌍 భాషా మద్దతు",
    langInfoText: "మీ భాషలో టైప్ చేయండి.",
    loaderText: "మీ పంటను విశ్లేషిస్తున్నాము...",
    welcomeMsg: "నమస్కారం! నేను AgriSense AI. పంటలు, నేల, వాతావరణం లేదా వ్యవసాయం గురించి ఏదైనా అడగండి.",
    quickQuestions: [
      "వరికి ఏ ఎరువు వేయాలి?",
      "ఆకులు పసుపు అవుతున్నాయి, ఏం చేయాలి?",
      "పత్తికి నీళ్ళు ఎప్పుడు పెట్టాలి?",
      "టమాటాలో పురుగుల నివారణ?",
      "గోధుమ విత్తే సమయం ఎప్పుడు?"
    ]
  },
  ta: {
    dashTitle: "வணக்கம், விவசாயியே! 🌾",
    dashSubtitle: "இன்று உங்கள் பண்ணை நிலை",
    statCrops: "பயிர்கள்",
    statAlerts: "எச்சரிக்கைகள்",
    statIrrigation: "நீர்ப்பாசனம்",
    statTemp: "வெப்பநிலை",
    wcTitle: "வானிலை",
    dcTitle: "இன்றைய செயல்கள்",
    acTitle: "பயிர் எச்சரிக்கைகள்",
    qdTitle: "விரைவான நோய் கண்டறிதல்",
    qdPrompt: "நோயைக் கண்டறிய பயிரின் புகைப்படத்தைப் பதிவேற்றவும்",
    diagTitle: "🔬 பயிர் நோய் கண்டறிதல்",
    diagSubtitle: "நோயைக் கண்டறிய உங்கள் பயிரின் புகைப்படத்தைப் பதிவேற்றவும்",
    upHead: "புகைப்படத்தை இங்கே விடவும்",
    upSub: "அல்லது உலாவ கிளிக் செய்யவும் · JPG, PNG",
    csLabel: "பயிர் வகையைத் தேர்ந்தெடுக்கவும்:",
    rpText: "முடிவுகளைக் காண புகைப்படத்தைப் பதிவேற்றவும்",
    advTitle: "🌦️ ஸ்மார்ட் ஆலோசனை",
    advSubtitle: "வானிலை அடிப்படையிலான பரிந்துரைகள்",
    chatTitle: "💬 AI விவசாய உதவியாளர்",
    chatSubtitle: "உங்கள் பயிர்கள் பற்றி எதையும் கேளுங்கள்",
    decTitle: "📊 முடிவு ஆதரவு அமைப்பு",
    decSubtitle: "உங்கள் பண்ணைக்கான பரிந்துரைகள்",
    qsTitle: "💡 விரைவான கேள்விகள்",
    langInfoTitle: "🌍 மொழி ஆதரவு",
    langInfoText: "உங்கள் மொழியில் தட்டச்சு செய்யவும்.",
    loaderText: "உங்கள் பயிர் பகுப்பாய்வு செய்யப்படுகிறது...",
    welcomeMsg: "வணக்கம்! நான் AgriSense AI. பயிர்கள், மண், வானிலை பற்றி எதையும் கேளுங்கள்.",
    quickQuestions: [
      "நெற்பயிருக்கு எந்த உரம்?",
      "மஞ்சள் இலைகளுக்கு என்ன செய்வது?",
      "பருத்திக்கு எப்போது நீர் பாய்ச்ச வேண்டும்?",
      "தக்காளி பூச்சிக் கட்டுப்பாடு?",
      "கோதுமை விதைக்க சிறந்த நேரம்?"
    ]
  },
  kn: {
    dashTitle: "ನಮಸ್ಕಾರ, ರೈತರೆ! 🌾",
    dashSubtitle: "ಇಂದು ನಿಮ್ಮ ಕೃಷಿ ಸ್ಥಿತಿ",
    statCrops: "ಬೆಳೆಗಳು",
    statAlerts: "ಎಚ್ಚರಿಕೆಗಳು",
    statIrrigation: "ನೀರಾವರಿ",
    statTemp: "ತಾಪಮಾನ",
    wcTitle: "ಹವಾಮಾನ",
    dcTitle: "ಇಂದಿನ ಕಾರ್ಯಗಳು",
    acTitle: "ಬೆಳೆ ಎಚ್ಚರಿಕೆಗಳು",
    qdTitle: "ತ್ವರಿತ ರೋಗನಿರ್ಣಯ",
    qdPrompt: "ರೋಗ ಪತ್ತೆಹಚ್ಚಲು ಬೆಳೆಯ ಫೋಟೋ ಅಪ್ಲೋಡ್ ಮಾಡಿ",
    diagTitle: "🔬 ಬೆಳೆ ರೋಗನಿರ್ಣಯ",
    diagSubtitle: "ರೋಗ ಪತ್ತೆಹಚ್ಚಲು ನಿಮ್ಮ ಬೆಳೆಯ ಫೋಟೋ ಅಪ್ಲೋಡ್ ಮಾಡಿ",
    upHead: "ಫೋಟೋವನ್ನು ಇಲ್ಲಿ ಬಿಡಿ",
    upSub: "ಅಥವಾ ಬ್ರೌಸ್ ಮಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ · JPG, PNG",
    csLabel: "ಬೆಳೆಯ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ:",
    rpText: "ಫಲಿತಾಂಶಗಳನ್ನು ನೋಡಲು ಫೋಟೋ ಅಪ್ಲೋಡ್ ಮಾಡಿ",
    advTitle: "🌦️ ಸ್ಮಾರ್ಟ್ ಸಲಹೆ",
    advSubtitle: "ಹವಾಮಾನ ಆಧಾರಿತ ಶಿಫಾರಸುಗಳು",
    chatTitle: "💬 AI ಕೃಷಿ ಸಹಾಯಕ",
    chatSubtitle: "ನಿಮ್ಮ ಬೆಳೆಗಳ ಬಗ್ಗೆ ಏನನ್ನಾದರೂ ಕೇಳಿ",
    decTitle: "📊 ನಿರ್ಧಾರ ಬೆಂಬಲ ವ್ಯವಸ್ಥೆ",
    decSubtitle: "ನಿಮ್ಮ ಕೃಷಿಗೆ ಶಿಫಾರಸುಗಳು",
    qsTitle: "💡 ತ್ವರಿತ ಪ್ರಶ್ನೆಗಳು",
    langInfoTitle: "🌍 ಭಾಷಾ ಬೆಂಬಲ",
    langInfoText: "ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ.",
    loaderText: "ನಿಮ್ಮ ಬೆಳೆಯನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...",
    welcomeMsg: "ನಮಸ್ಕಾರ! ನಾನು AgriSense AI. ಬೆಳೆಗಳು, ಮಣ್ಣು, ಹವಾಮಾನದ ಬಗ್ಗೆ ಏನನ್ನಾದರೂ ಕೇಳಿ.",
    quickQuestions: [
      "ಭತ್ತಕ್ಕೆ ಯಾವ ಗೊಬ್ಬರ?",
      "ಹಳದಿ ಎಲೆಗಳಿಗೆ ಏನು ಮಾಡಬೇಕು?",
      "ಹತ್ತಿಗೆ ಯಾವಾಗ ನೀರು ಹಾಯಿಸಬೇಕು?",
      "ಟೊಮೆಟೊ ಕೀಟ ನಿಯಂತ್ರಣ?",
      "ಗೋಧಿ ಬಿತ್ತಲು ಉತ್ತಮ ಸಮಯ?"
    ]
  },
  ml: {
    dashTitle: "നമസ്കാരം, കർഷകാ! 🌾",
    dashSubtitle: "ഇന്ന് നിങ്ങളുടെ കൃഷിസ്ഥിതി",
    statCrops: "വിളകൾ",
    statAlerts: "മുന്നറിയിപ്പുകൾ",
    statIrrigation: "ജലസേചനം",
    statTemp: "താപനില",
    wcTitle: "കാലാവസ്ഥ",
    dcTitle: "ഇന്നത്തെ പ്രവർത്തനങ്ങൾ",
    acTitle: "വിള മുന്നറിയിപ്പുകൾ",
    qdTitle: "പെട്ടെന്നുള്ള രോഗനിർണയം",
    qdPrompt: "രോഗം കണ്ടുപിടിക്കാൻ വിളയുടെ ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക",
    diagTitle: "🔬 വിള രോഗനിർണയം",
    diagSubtitle: "രോഗം കണ്ടുപിടിക്കാൻ നിങ്ങളുടെ വിളയുടെ ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക",
    upHead: "ഫോട്ടോ ഇവിടെ ഇടുക",
    upSub: "അല്ലെങ്കിൽ ബ്രൗസ് ചെയ്യാൻ ക്ലിക്കുചെയ്യുക · JPG, PNG",
    csLabel: "വിളയുടെ തരം തിരഞ്ഞെടുക്കുക:",
    rpText: "ഫലങ്ങൾ കാണാൻ ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക",
    advTitle: "🌦️ സ്മാർട്ട് ഉപദേശം",
    advSubtitle: "കാലാവസ്ഥാധിഷ്ഠിത ശുപാർശകൾ",
    chatTitle: "💬 AI കാർഷിക സഹായി",
    chatSubtitle: "നിങ്ങളുടെ വിളകളെക്കുറിച്ച് എന്തും ചോദിക്കുക",
    decTitle: "📊 തീരുമാന പിന്തുണ സംവിധാനം",
    decSubtitle: "നിങ്ങളുടെ കൃഷിക്കുള്ള ശുപാർശകൾ",
    qsTitle: "💡 പെട്ടെന്നുള്ള ചോദ്യങ്ങൾ",
    langInfoTitle: "🌍 ഭാഷാ പിന്തുണ",
    langInfoText: "നിങ്ങളുടെ ഭാഷയിൽ ടൈപ്പുചെയ്യുക.",
    loaderText: "നിങ്ങളുടെ വിള വിശകലനം ചെയ്യുന്നു...",
    welcomeMsg: "നമസ്കാരം! ഞാൻ AgriSense AI ആണ്. വിളകൾ, മണ്ണ്, കാലാവസ്ഥ എന്നിവയെക്കുറിച്ച് എന്തും ചോദിക്കുക.",
    quickQuestions: [
      "നെല്ലിന് ഏത് വളം?",
      "മഞ്ഞ ഇലകൾക്ക് എന്ത് ചെയ്യണം?",
      "പരുത്തിക്ക് എപ്പോൾ നനയ്ക്കണം?",
      "തക്കാളി കീടനിയന്ത്രണം?",
      "ഗോതമ്പ് വിതയ്ക്കാൻ ഏറ്റവും അനുയോജ്യമായ സമയം?"
    ]
  },
  mr: {
    dashTitle: "नमस्कार, शेतकरी मित्र! 🌾",
    dashSubtitle: "आजची तुमची शेतीची स्थिती",
    statCrops: "पिके",
    statAlerts: "इशारे",
    statIrrigation: "सिंचन",
    statTemp: "तापमान",
    wcTitle: "हवामान अद्यतन",
    dcTitle: "आजची कामे",
    acTitle: "पीक इशारे",
    qdTitle: "जलद निदान",
    qdPrompt: "निदानासाठी पिकाचा फोटो अपलोड करा",
    diagTitle: "🔬 पीक रोग निदान",
    diagSubtitle: "रोग ओळखण्यासाठी पिकाचा फोटो अपलोड करा",
    upHead: "फोटो येथे टाका",
    upSub: "किंवा ब्राउझ करण्यासाठी क्लिक करा · JPG, PNG",
    csLabel: "पिकाचा प्रकार निवडा:",
    rpText: "निकाल पाहण्यासाठी फोटो अपलोड करा",
    advTitle: "🌦️ स्मार्ट सल्ला",
    advSubtitle: "हवामानावर आधारित शिफारसी",
    chatTitle: "💬 AI कृषी सहाय्यक",
    chatSubtitle: "तुमच्या पिकांबद्दल काहीही विचारा",
    decTitle: "📊 निर्णय समर्थन प्रणाली",
    decSubtitle: "तुमच्या शेतीसाठी शिफारसी",
    qsTitle: "💡 जलद प्रश्न",
    langInfoTitle: "🌍 भाषा समर्थन",
    langInfoText: "तुमच्या भाषेत टाईप करा.",
    loaderText: "तुमच्या पिकाचे विश्लेषण करत आहे...",
    welcomeMsg: "नमस्कार! मी AgriSense AI आहे. पिके, माती, हवामान किंवा शेतीबद्दल काहीही विचारा.",
    quickQuestions: [
      "भातासाठी कोणते खत?",
      "पिवळ्या पानांवर काय उपाय?",
      "कापसाला पाणी कधी द्यावे?",
      "टोमॅटो कीड नियंत्रण?",
      "गहू पेरण्याची योग्य वेळ?"
    ]
  },
  pa: {
    dashTitle: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ, ਕਿਸਾਨ ਵੀਰ! 🌾",
    dashSubtitle: "ਅੱਜ ਤੁਹਾਡੇ ਖੇਤ ਦੀ ਸਥਿਤੀ",
    statCrops: "ਫ਼ਸਲਾਂ",
    statAlerts: "ਅਲਰਟ",
    statIrrigation: "ਸਿੰਚਾਈ",
    statTemp: "ਤਾਪਮਾਨ",
    wcTitle: "ਮੌਸਮ ਅੱਪਡੇਟ",
    dcTitle: "ਅੱਜ ਦੇ ਕੰਮ",
    acTitle: "ਫ਼ਸਲ ਅਲਰਟ",
    qdTitle: "ਤੁਰੰਤ ਨਿਦਾਨ",
    qdPrompt: "ਨਿਦਾਨ ਲਈ ਫ਼ਸਲ ਦੀ ਫੋਟੋ ਅੱਪਲੋਡ ਕਰੋ",
    diagTitle: "🔬 ਫ਼ਸਲ ਰੋਗ ਨਿਦਾਨ",
    diagSubtitle: "ਰੋਗ ਦੀ ਪਛਾਣ ਲਈ ਆਪਣੀ ਫ਼ਸਲ ਦੀ ਫੋਟੋ ਅੱਪਲੋਡ ਕਰੋ",
    upHead: "ਫੋਟੋ ਇੱਥੇ ਛੱਡੋ",
    upSub: "ਜਾਂ ਬ੍ਰਾਊਜ਼ ਕਰਨ ਲਈ ਕਲਿੱਕ ਕਰੋ · JPG, PNG",
    csLabel: "ਫ਼ਸਲ ਦੀ ਕਿਸਮ ਚੁਣੋ:",
    rpText: "ਨਤੀਜੇ ਦੇਖਣ ਲਈ ਫੋਟੋ ਅੱਪਲੋਡ ਕਰੋ",
    advTitle: "🌦️ ਸਮਾਰਟ ਸਲਾਹ",
    advSubtitle: "ਮੌਸਮ ਅਧਾਰਤ ਸਿਫਾਰਸ਼ਾਂ",
    chatTitle: "💬 AI ਖੇਤੀਬਾੜੀ ਸਹਾਇਕ",
    chatSubtitle: "ਆਪਣੀ ਫ਼ਸਲ ਬਾਰੇ ਕੁਝ ਵੀ ਪੁੱਛੋ",
    decTitle: "📊 ਫੈਸਲਾ ਸਹਾਇਤਾ ਪ੍ਰਣਾਲੀ",
    decSubtitle: "ਤੁਹਾਡੇ ਖੇਤ ਲਈ ਸਿਫਾਰਸ਼ਾਂ",
    qsTitle: "💡 ਤੁਰੰਤ ਸਵਾਲ",
    langInfoTitle: "🌍 ਭਾਸ਼ਾ ਸਮਰਥਨ",
    langInfoText: "ਆਪਣੀ ਭਾਸ਼ਾ ਵਿੱਚ ਟਾਈਪ ਕਰੋ।",
    loaderText: "ਤੁਹਾਡੀ ਫ਼ਸਲ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਹੋ ਰਿਹਾ ਹੈ...",
    welcomeMsg: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ AgriSense AI ਹਾਂ। ਫ਼ਸਲਾਂ, ਮਿੱਟੀ, ਮੌਸਮ ਬਾਰੇ ਕੁਝ ਵੀ ਪੁੱਛੋ।",
    quickQuestions: [
      "ਝੋਨੇ ਲਈ ਕਿਹੜੀ ਖਾਦ?",
      "ਪੀਲੇ ਪੱਤਿਆਂ ਦਾ ਇਲਾਜ?",
      "ਕਪਾਹ ਨੂੰ ਪਾਣੀ ਕਦੋਂ ਦੇਣਾ ਹੈ?",
      "ਟਮਾਟਰ ਕੀੜੇ ਕੰਟਰੋਲ?",
      "ਕਣਕ ਬੀਜਣ ਦਾ ਸਹੀ ਸਮਾਂ?"
    ]
  }
};

let currentLang = 'en';

function t(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS['en'][key] || key;
}

function setLanguage(lang) {
  currentLang = lang;
  applyTranslations();
}

function applyTranslations() {
  const ids = [
    ['dash-title','dashTitle'],['dash-subtitle','dashSubtitle'],
    ['stat-crops','statCrops'],['stat-alerts','statAlerts'],
    ['stat-irrigation','statIrrigation'],['stat-temp','statTemp'],
    ['wc-title','wcTitle'],['dc-title','dcTitle'],['ac-title','acTitle'],
    ['qd-title','qdTitle'],['qd-prompt','qdPrompt'],
    ['diag-title','diagTitle'],['diag-subtitle','diagSubtitle'],
    ['up-head','upHead'],['up-sub','upSub'],['cs-label','csLabel'],
    ['rp-text','rpText'],['adv-title','advTitle'],['adv-subtitle','advSubtitle'],
    ['chat-title','chatTitle'],['chat-subtitle','chatSubtitle'],
    ['dec-title','decTitle'],['dec-subtitle','decSubtitle'],
    ['qs-title','qsTitle'],['lang-info-title','langInfoTitle'],
    ['lang-info-text','langInfoText'],['loader-text','loaderText'],
    ['welcomeMsg','welcomeMsg']
  ];
  ids.forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = t(key);
  });
  // Quick questions
  const qqContainer = document.getElementById('quickQuestions');
  if (qqContainer) {
    qqContainer.innerHTML = '';
    t('quickQuestions').forEach(q => {
      const btn = document.createElement('button');
      btn.className = 'quick-q-btn';
      btn.textContent = q;
      btn.onclick = () => { document.getElementById('chatInput').value = q; sendChatMessage(); };
      qqContainer.appendChild(btn);
    });
  }
  // Chat placeholder
  const ci = document.getElementById('chatInput');
  if (ci) ci.placeholder = currentLang==='hi' ? 'अपना सवाल यहाँ लिखें...' : currentLang==='te' ? 'మీ ప్రశ్న ఇక్కడ టైప్ చేయండి...' : 'Type your farming question...';
}
