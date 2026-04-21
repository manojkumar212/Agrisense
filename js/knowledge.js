// =====================
// KNOWLEDGE BASE (RAG)
// =====================
const KNOWLEDGE_BASE = {
  diseases: {
    rice: [
      {
        name: "Blast Disease",
        nameHi: "धान का झुलसा रोग",
        nameTe: "వరి బ్లాస్ట్ వ్యాధి",
        pathogen: "Magnaporthe oryzae (Fungus)",
        research_summary: "Research indicates that M. oryzae infection is favored by high humidity (>90%) and temperatures between 25-28°C. Excessive nitrogen application significantly increases susceptibility by thinning epidermal cell walls.",
        symptoms: ["Diamond-shaped lesions on leaves","Gray/white center with brown border","Neck rot","Panicle death"],
        severity: "High",
        confidence: 87,
        chemical_control: [
          "Tricyclazole 75% WP @ 0.6g/L water",
          "Isoprothiolane 40% EC @ 1.5ml/L water",
          "Carbendazim 50% WP @ 1g/L water"
        ],
        biological_control: [
          "Pseudomonas fluorescens @ 10g/L water (foliar spray)",
          "Trichoderma viride seed treatment @ 10g/kg seed"
        ],
        cultural_practices: [
          "Avoid excessive Nitrogen fertilizer (split doses recommended)",
          "Maintain field hygiene and remove alternate hosts",
          "Use resistant varieties (IR64, Swarna)"
        ]
      },
      {
        name: "Brown Plant Hopper",
        nameHi: "भूरा माहू",
        nameTe: "గోధుమ రంగు నల్లి",
        pathogen: "Nilaparvata lugens (Insect Vector)",
        research_summary: "BPH causes 'hopper burn' by sucking sap from the phloem. Studies show prophylactic use of pyrethroid insecticides destroys natural predators (spiders, mirid bugs), leading to severe BPH resurgence.",
        symptoms: ["Yellowing from base","Hopper burn (circular patches)","Wilting","Sticky honeydew on stems"],
        severity: "High",
        confidence: 82,
        chemical_control: [
          "Pymetrozine 50% WG @ 0.6g/L water",
          "Dinotefuran 20% SG @ 0.4g/L water",
          "Buprofezin 25% SC @ 1.5ml/L water"
        ],
        biological_control: [
          "Conserve natural enemies like Lycosa pseudoannulata (wolf spider)",
          "Beauveria bassiana @ 5g/L during high humidity"
        ],
        cultural_practices: [
          "Drain water from field for 3-4 days (alternate wetting and drying)",
          "Provide 30cm alleyways every 2m for aeration",
          "Strictly avoid synthetic pyrethroids"
        ]
      }
    ],
    wheat: [
      {
        name: "Yellow Rust",
        nameHi: "पीला रतुआ",
        nameTe: "పసుపు తుప్పు",
        pathogen: "Puccinia striiformis f. sp. tritici (Fungus)",
        research_summary: "Yellow rust is an obligate biotrophic fungus that thrives in cool (10-15°C) and humid weather. A 2021 study showed early fungicide intervention at the flag-leaf stage prevents up to 70% yield loss.",
        symptoms: ["Yellow stripes on leaves","Powdery yellow pustules","Stunted growth","Yield loss up to 70%"],
        severity: "High",
        confidence: 91,
        chemical_control: [
          "Propiconazole 25% EC @ 1ml/L water",
          "Tebuconazole 25.9% EC @ 1ml/L water"
        ],
        biological_control: [
          "Bacillus subtilis strains have shown moderate efficacy in greenhouse trials (not commercially standard yet)."
        ],
        cultural_practices: [
          "Use resistant varieties (e.g., HD 2967, PBW 343 substitutes)",
          "Early sowing to escape peak infection windows",
          "Balanced N:P:K fertilizer to prevent weak cellular structures"
        ]
      }
    ],
    cotton: [
      {
        name: "Bollworm Attack",
        nameHi: "बॉलवर्म आक्रमण",
        nameTe: "బాల్‌వర్మ్ దాడి",
        pathogen: "Helicoverpa armigera (Lepidoptera)",
        research_summary: "H. armigera has developed widespread resistance to synthetic pyrethroids. Integrated Pest Management (IPM) combining pheromone trapping and bio-pesticides is statistically proven to be the most effective long-term strategy.",
        symptoms: ["Holes in bolls","Caterpillars inside bolls","Damaged squares and flowers","Boll shedding"],
        severity: "High",
        confidence: 89,
        chemical_control: [
          "Spinosad 45% SC @ 0.3ml/L water",
          "Chlorantraniliprole 18.5% SC @ 0.3ml/L water"
        ],
        biological_control: [
          "Helicoverpa armigera Nuclear Polyhedrosis Virus (HaNPV) @ 250 LE/acre",
          "Release of Trichogramma chilonis egg parasitoids @ 40,000/acre"
        ],
        cultural_practices: [
          "Install pheromone traps (5 traps/acre) for monitoring",
          "Grow trap crops like marigold or okra around the field",
          "Deep summer ploughing to destroy pupae"
        ]
      }
    ],
    tomato: [
      {
        name: "Early Blight",
        nameHi: "अगेती झुलसा",
        nameTe: "ముందస్తు ఎండుతుమ్మ",
        pathogen: "Alternaria solani (Fungus)",
        research_summary: "A. solani produces alternaric acid which causes necrotic lesions. It overwinters in crop debris. Foliar application of calcium and boron has been shown to fortify cell walls against fungal penetration.",
        symptoms: ["Dark brown spots with concentric rings","Yellowing around spots","Leaf drop","Fruit lesions at stem end"],
        severity: "Medium",
        confidence: 84,
        chemical_control: [
          "Mancozeb 75% WP @ 2.5g/L water",
          "Azoxystrobin 23% SC @ 1ml/L water"
        ],
        biological_control: [
          "Trichoderma harzianum soil drench @ 10g/L",
          "Bacillus amyloliquefaciens foliar spray"
        ],
        cultural_practices: [
          "Crop rotation with non-solanaceous crops for minimum 3 years",
          "Use drip irrigation to keep foliage dry",
          "Stake plants to improve air circulation"
        ]
      }
    ],
    maize: [
      {
        name: "Fall Armyworm",
        nameHi: "फॉल आर्मीवर्म",
        nameTe: "ఫాల్ ఆర్మీవర్మ్",
        pathogen: "Spodoptera frugiperda (Moth)",
        research_summary: "FAW is an invasive pest that can cause up to 73% yield loss in maize. Studies show it feeds deep inside the whorl, making contact insecticides ineffective.",
        symptoms: ["Window pane damage on leaves","Ragged holes","Frass in whorl","Multiple plants attacked"],
        severity: "High",
        confidence: 92,
        chemical_control: [
          "Emamectin Benzoate 5% SG @ 0.4g/L into whorl",
          "Spinetoram 11.7% SC @ 0.5ml/L water"
        ],
        biological_control: [
          "Metarhizium rileyi @ 5g/L water",
          "Release of Telenomus remus egg parasitoids"
        ],
        cultural_practices: [
          "Early sowing to escape peak infestation",
          "Intercropping with legumes (Push-Pull strategy)"
        ]
      }
    ],
    groundnut: [
      {
        name: "Tikka Disease (Leaf Spot)",
        nameHi: "टिक्का रोग",
        nameTe: "టిక్కా వ్యాధి",
        pathogen: "Cercospora arachidicola (Fungus)",
        research_summary: "Early and late leaf spots cause severe defoliation, reducing pod yield by 50%. The pathogen survives in crop residues and is dispersed by wind and rain splashes.",
        symptoms: ["Circular brown/black spots","Yellow halo around spots","Defoliation","Reduced pod filling"],
        severity: "Medium",
        confidence: 80,
        chemical_control: [
          "Chlorothalonil 75% WP @ 2g/L water",
          "Hexaconazole 5% SC @ 1ml/L water"
        ],
        biological_control: [
          "Pseudomonas fluorescens soil application @ 2.5kg/ha"
        ],
        cultural_practices: [
          "Crop rotation with cereals",
          "Deep summer ploughing to bury crop debris"
        ]
      }
    ],
    chilli: [
      {
        name: "Anthracnose / Fruit Rot",
        nameHi: "चिली फल सड़न",
        nameTe: "మిర్చి కాయ కుళ్ళు",
        pathogen: "Colletotrichum capsici (Fungus)",
        research_summary: "Anthracnose causes severe post-harvest losses. Infection occurs at all stages but symptoms appear on ripe fruits. High moisture and temperatures > 28°C favor the disease.",
        symptoms: ["Sunken circular lesions on fruit","Orange/pink spore masses","Fruit shriveling","Post-harvest loss"],
        severity: "High",
        confidence: 86,
        chemical_control: [
          "Azoxystrobin 23% SC @ 1ml/L water",
          "Propiconazole 25% EC @ 1ml/L water"
        ],
        biological_control: [
          "Trichoderma viride @ 5g/L as foliar spray"
        ],
        cultural_practices: [
          "Use disease-free seeds from healthy pods",
          "Avoid overhead irrigation to reduce spore splash"
        ]
      }
    ],
    sugarcane: [
      {
        name: "Red Rot",
        nameHi: "गन्ने का लाल सड़न",
        nameTe: "చెరుకు ఎర్ర కుళ్ళు",
        pathogen: "Colletotrichum falcatum (Fungus)",
        research_summary: "Known as the 'cancer of sugarcane', red rot spreads through infected setts and irrigation water. Studies indicate chemical control is ineffective once established; prevention is the only cure.",
        symptoms: ["Internal red discoloration","Alcoholic smell","White patches with red spots inside","Plant wilting"],
        severity: "High",
        confidence: 83,
        chemical_control: [
          "Thiophanate Methyl 70% WP @ 1g/L (preventative sett dipping)"
        ],
        biological_control: [
          "Trichoderma harzianum culture application in furrows"
        ],
        cultural_practices: [
          "Uproot and burn infected stools immediately",
          "Use disease-free setts for replanting",
          "Plant resistant varieties (e.g., Co-86032, Co-0238 substitutes)"
        ]
      }
    ]
  }
}; // End of KNOWLEDGE_BASE

// ---- CHAT RESPONSE DATABASE ----
const CHAT_DB = {
  en: {
    greeting: "Hello! I am AgriSense AI. How can I help you with your farm today?",
    unknown: "I'm not sure I understand. I can help you with:\n• Fertilizers & Irrigation\n• Pest & Disease control\n• Sowing times\n• Weather & Soil health\n\nPlease try asking differently, or upload a photo of your crop for diagnosis.",
    fertilizer: {
      rice: "📘 For Rice:\n• Basal: 25 kg Urea + 50 kg SSP + 25 kg MOP per acre\n• At tillering (25 days): Apply 25 kg Urea\n• At panicle initiation: Apply 25 kg Urea + 25 kg MOP\n👉 Action: Apply basal dose before transplanting.",
      wheat: "📘 For Wheat:\n• Basal: 50 kg DAP + 25 kg MOP per acre\n• At crown root (21 days): Apply 35 kg Urea\n• At jointing stage: Apply 20 kg Urea\n👉 Action: Apply DAP + MOP at sowing time.",
      cotton: "📘 For Cotton:\n• Basal: 25 kg DAP + 15 kg MOP per acre\n• At squaring: Apply 20 kg Urea\n• At boll development: Apply 15 kg MOP\n👉 Action: Do NOT over-apply nitrogen — it causes leaf curl.",
      tomato: "📘 For Tomato:\n• Basal: 30 kg DAP + 20 kg MOP per acre\n• Foliar: Calcium Nitrate 2g/L at flowering\n• At fruiting: Apply 20 kg SOP\n👉 Action: Use drip fertigation for best results.",
      default: "📘 General Fertilizer Guide:\n• N:P:K ratio should be 4:2:1 for most crops\n• Apply as per soil test report\n• Split nitrogen in 3 doses\n👉 Action: Get a soil test from your nearest Krishi Kendra."
    },
    irrigation: {
      rice: "📘 Rice Irrigation:\n• Keep 5cm standing water for first 30 days\n• Drain at tillering (for 2-3 days)\n• Maintain 3cm water till maturity\n👉 Action: Check water level daily in paddy field.",
      cotton: "📘 Cotton Irrigation:\n• Irrigate every 7-10 days in summer\n• Avoid waterlogging — it causes root rot\n• Critical stages: Squaring and boll development\n👉 Action: Use drip irrigation if possible. 30% water saving.",
      wheat: "📘 Wheat Irrigation:\n• Crown root initiation (21 days) — CRITICAL\n• Tillering (45 days)\n• Flowering (75 days)\n• Grain filling (90 days)\n👉 Action: Never miss the crown root irrigation — yield drops 40%.",
      default: "📘 General Irrigation:\n• Irrigate based on crop stage and soil moisture\n• Avoid waterlogging in all crops\n• Drip or sprinkler irrigation saves 40% water\n👉 Action: Check soil moisture before irrigating."
    },
    pest: "📘 General Pest Control:\n• Monitor crops twice a week\n• Use yellow sticky traps for sucking pests\n• Pheromone traps for moths and borers\n• Spray only when Economic Threshold Level (ETL) is reached\n👉 Action: Do NOT spray pesticides randomly — it kills beneficial insects.",
    soil: "📘 Soil Health:\n• Get soil tested every 2 years\n• Ideal pH: 6.0–7.5 for most crops\n• Add organic matter (FYM 5 tonnes/acre)\n• Green manuring improves soil structure\n👉 Action: Visit nearest Soil Testing Laboratory — Free of cost.",
    sowing: {
      rice: "📘 Rice Sowing:\n• Kharif season: June–July\n• Seed rate: 25 kg/acre (transplanted)\n• Nursery: 30-day-old seedlings\n• Spacing: 20cm × 15cm\n👉 Action: Sow after first monsoon rains.",
      wheat: "📘 Wheat Sowing:\n• Rabi season: November 1–30 (best: Nov 10–25)\n• Seed rate: 40 kg/acre\n• Spacing: 22.5 cm row distance\n• Depth: 5–6 cm\n👉 Action: Late sowing after Dec 15 reduces yield by 1% per day.",
      default: "📘 Sowing Guide:\n• Follow the recommended season for your region\n• Use certified seeds from government outlets\n• Seed treatment is mandatory\n👉 Action: Contact local agriculture officer for variety recommendation."
    },
    yellow_leaves: "📘 Yellow leaves can mean:\n• Nitrogen deficiency → Apply Urea 15 kg/acre\n• Waterlogging → Drain field immediately\n• Iron deficiency → Spray Ferrous Sulfate 5g/L\n• Disease (check for spots)\n👉 Action: Check if leaves are uniform yellow (nutrient) or have spots (disease). Upload a photo for accurate diagnosis.",
    weather: "🌦️ Check the Smart Advisory tab for live weather forecasts and irrigation advice based on your location.",
    disease: "📘 For crop disease diagnosis:\n• Go to Crop Diagnosis tab\n• Upload a clear photo of the affected plant\n• Select your crop type\n• Get instant disease detection + treatment plan\n👉 Action: Click Crop Diagnosis in the sidebar now.",
    yield: "📘 To increase crop yield:\n• Use certified high-yield varieties\n• Balanced fertilizer (soil test recommended)\n• Timely irrigation at critical stages\n• Integrated pest management\n• Proper plant spacing\n👉 Action: Get a free soil test from your nearest Krishi Kendra.",
    scheme: "📘 Key Government Schemes:\n• PM-KISAN: ₹6,000/year direct benefit\n• Fasal Bima Yojana: Crop insurance\n• Soil Health Card: Free soil testing\n• KCC: Kisan Credit Card at low interest\n👉 Action: Visit your nearest CSC or Agriculture Office to apply."
  },
  hi: {
    greeting: "नमस्ते! मैं एग्रीसेंस एआई हूँ। आज मैं आपके खेत में कैसे मदद कर सकता हूँ?",
    unknown: "मुझे ठीक से समझ नहीं आया। मैं इनमें मदद कर सकता हूँ:\n• खाद और सिंचाई\n• कीट और रोग नियंत्रण\n• बुवाई का समय\n• मौसम और मिट्टी का स्वास्थ्य\n\nकृपया अलग तरह से पूछें, या बीमारी की पहचान के लिए अपनी फसल की फोटो अपलोड करें।",
    fertilizer: {
      rice: "📘 धान के लिए:\n• बेसल: 25 किलो यूरिया + 50 किलो SSP + 25 किलो MOP प्रति एकड़\n• कल्ले फूटते समय (25 दिन): 25 किलो यूरिया डालें\n• बालियाँ आते समय: 25 किलो यूरिया + 25 किलो MOP\n👉 कार्य: रोपाई से पहले बेसल डोज़ डालें।",
      wheat: "📘 गेहूं के लिए:\n• बेसल: 50 किलो DAP + 25 किलो MOP प्रति एकड़\n• 21 दिन पर: 35 किलो यूरिया डालें\n• गांठ बनते समय: 20 किलो यूरिया डालें\n👉 कार्य: बुवाई के समय DAP + MOP डालें।",
      cotton: "📘 कपास के लिए:\n• बेसल: 25 किलो DAP + 15 किलो MOP प्रति एकड़\n• फूल आते समय: 20 किलो यूरिया डालें\n• टिंडे बनते समय: 15 किलो MOP डालें\n👉 कार्य: ज्यादा नाइट्रोजन न डालें — इससे पत्ते मुड़ने का रोग होता है।",
      tomato: "📘 टमाटर के लिए:\n• बेसल: 30 किलो DAP + 20 किलो MOP प्रति एकड़\n• फूल आते समय: 2g/L कैल्शियम नाइट्रेट का स्प्रे\n• फल आते समय: 20 किलो SOP डालें\n👉 कार्य: सर्वोत्तम परिणामों के लिए ड्रिप इरिगेशन का उपयोग करें।",
      default: "📘 सामान्य खाद गाइड:\n• N:P:K अनुपात ज्यादातर फसलों के लिए 4:2:1 होना चाहिए\n• मिट्टी परीक्षण रिपोर्ट के अनुसार डालें\n• नाइट्रोजन को 3 बार में डालें\n👉 कार्य: अपने नजदीकी कृषि केंद्र से मिट्टी की जांच कराएं।"
    },
    irrigation: {
      rice: "📘 धान की सिंचाई:\n• पहले 30 दिनों तक 5 सेमी पानी रखें\n• कल्ले फूटते समय (2-3 दिन) पानी निकालें\n• पकने तक 3 सेमी पानी बनाए रखें\n👉 कार्य: खेत में रोज़ पानी का स्तर जांचें।",
      cotton: "📘 कपास की सिंचाई:\n• गर्मियों में हर 7-10 दिन में सिंचाई करें\n• जलभराव न होने दें — इससे जड़ सड़न होती है\n• महत्वपूर्ण चरण: फूल और टिंडे बनते समय\n👉 कार्य: हो सके तो ड्रिप सिंचाई का उपयोग करें।",
      wheat: "📘 गेहूं की सिंचाई:\n• क्राउन रूट स्टेज (21 दिन) — सबसे महत्वपूर्ण\n• कल्ले फूटते समय (45 दिन)\n• फूल आते समय (75 दिन)\n• दाने भरते समय (90 दिन)\n👉 कार्य: 21 दिन वाली सिंचाई कभी न भूलें — उपज 40% गिर सकती है।",
      default: "📘 सामान्य सिंचाई:\n• फसल की अवस्था और मिट्टी की नमी के आधार पर सिंचाई करें\n• किसी भी फसल में जलभराव न होने दें\n• ड्रिप या स्प्रिंकलर सिंचाई से 40% पानी बचता है\n👉 कार्य: सिंचाई से पहले मिट्टी की नमी जांचें।"
    },
    pest: "📘 सामान्य कीट नियंत्रण:\n• हफ्ते में दो बार फसलों की जांच करें\n• रस चूसने वाले कीटों के लिए पीले चिपचिपे जाल (Yellow sticky traps) का उपयोग करें\n• केवल तभी स्प्रे करें जब नुकसान सीमा (ETL) पार हो जाए\n👉 कार्य: बिना वजह कीटनाशकों का छिड़काव न करें — यह मित्र कीटों को मारता है।",
    soil: "📘 मिट्टी का स्वास्थ्य:\n• हर 2 साल में मिट्टी की जांच कराएं\n• आदर्श pH: अधिकांश फसलों के लिए 6.0–7.5\n• जैविक खाद डालें (FYM 5 टन/एकड़)\n👉 कार्य: निकटतम मिट्टी परीक्षण प्रयोगशाला में जाएं — मुफ्त।",
    sowing: {
      rice: "📘 धान की बुवाई:\n• खरीफ सीजन: जून-जुलाई\n• बीज दर: 25 किग्रा/एकड़\n• नर्सरी: 30 दिन के पौधे\n• दूरी: 20 सेमी × 15 सेमी\n👉 कार्य: पहली मानसून बारिश के बाद रोपाई करें।",
      wheat: "📘 गेहूं की बुवाई:\n• रबी सीजन: 1-30 नवंबर (सर्वोत्तम: 10-25 नवंबर)\n• बीज दर: 40 किग्रा/एकड़\n• दूरी: 22.5 सेमी\n👉 कार्य: 15 दिसंबर के बाद बुवाई करने से उपज हर दिन 1% घट जाती है।",
      default: "📘 बुवाई गाइड:\n• अपने क्षेत्र के लिए अनुशंसित मौसम का पालन करें\n• प्रमाणित बीजों का उपयोग करें\n• बीज उपचार अनिवार्य है\n👉 कार्य: किस्म की सिफारिश के लिए स्थानीय कृषि अधिकारी से संपर्क करें।"
    },
    yellow_leaves: "📘 पत्ते पीले होने के कारण:\n• नाइट्रोजन की कमी → 15 किग्रा यूरिया/एकड़ डालें\n• जलभराव → खेत का पानी तुरंत निकालें\n• आयरन की कमी → फेरस सल्फेट 5g/L का छिड़काव करें\n👉 कार्य: चेक करें — एक समान पीला (पोषक कमी) या धब्बे हैं (रोग)। सटीक निदान के लिए फोटो अपलोड करें।",
    weather: "🌦️ लाइव मौसम पूर्वानुमान और सिंचाई सलाह के लिए Smart Advisory Tab देखें।",
    disease: "📘 फसल रोग निदान के लिए:\n• Crop Diagnosis टैब पर जाएं\n• प्रभावित पौधे की साफ फोटो अपलोड करें\n• अपनी फसल का प्रकार चुनें\n👉 कार्य: अभी साइडबार में Crop Diagnosis पर क्लिक करें।",
    yield: "📘 उपज बढ़ाने के लिए:\n• प्रमाणित उच्च उपज वाली किस्मों का उपयोग करें\n• संतुलित उर्वरक (मिट्टी परीक्षण अनुशंसित)\n• महत्वपूर्ण चरणों में समय पर सिंचाई\n👉 कार्य: अपने नजदीकी कृषि केंद्र से मिट्टी की जांच कराएं।",
    scheme: "📘 प्रमुख सरकारी योजनाएं:\n• पीएम-किसान: ₹6,000/वर्ष\n• फसल बीमा योजना: फसल बीमा\n• मृदा स्वास्थ्य कार्ड: मुफ्त मिट्टी परीक्षण\n👉 कार्य: आवेदन करने के लिए अपने नजदीकी सीएससी या कृषि कार्यालय पर जाएं।"
  },
  te: {
    greeting: "నమస్కారం! నేను అగ్రిసెన్స్ AI ని. ఈ రోజు మీ వ్యవసాయానికి నేను ఎలా సహాయపడగలను?",
    unknown: "నాకు సరిగ్గా అర్థం కాలేదు. నేను వీటిలో సహాయపడగలను:\n• ఎరువులు & నీటిపారుదల\n• పురుగుల నివారణ & రోగ నిర్ధారణ\n• విత్తే సమయాలు\n• వాతావరణం & నేల ఆరోగ్యం\n\nదయచేసి వేరేలా అడగండి, లేదా రోగ నిర్ధారణ కోసం మీ పంట ఫోటోను అప్‌లోడ్ చేయండి.",
    fertilizer: {
      rice: "📘 వరికి ఎరువు వేయు విధానం:\n• విత్తనం వేసే ముందు: ఎకరాకు 25 కిలో యూరియా + 50 కిలో సింగిల్ సూపర్ ఫాస్పేట్ + 25 కిలో MOP\n• 25 రోజులకు (తిల్లరింగ్): 25 కిలో యూరియా వేయండి\n• పానికిల్ దశలో: 25 కిలో యూరియా + 25 కిలో MOP\n👉 చర్య: నాటే ముందు బేసల్ డోస్ వేయండి.",
      wheat: "📘 గోధుమకు ఎరువు:\n• నాటే ముందు: ఎకరాకు 50 కిలో DAP + 25 కిలో MOP\n• 21 రోజులకు (క్రౌన్ రూట్): 35 కిలో యూరియా వేయండి\n• జాయింటింగ్ దశలో: 20 కిలో యూరియా వేయండి\n👉 చర్య: విత్తే సమయంలో DAP + MOP వేయండి.",
      cotton: "📘 పత్తికి ఎరువు:\n• నాటే ముందు: ఎకరాకు 25 కిలో DAP + 15 కిలో MOP\n• స్క్వేరింగ్ దశలో: 20 కిలో యూరియా\n• బాల్ దశలో: 15 కిలో MOP\n👉 చర్య: నత్రజని ఎక్కువ వేయకండి — ఆకు మడత వస్తుంది.",
      tomato: "📘 టమాటాకు ఎరువు:\n• నాటే ముందు: ఎకరాకు 30 కిలో DAP + 20 కిలో MOP\n• పూత దశలో: కాల్షియం నైట్రేట్ 2g/L పిచికారీ\n• కాయ దశలో: 20 కిలో SOP\n👉 చర్య: డ్రిప్ ఫర్టిగేషన్ ఉపయోగిస్తే మంచి ఫలితం వస్తుంది.",
      default: "📘 సాధారణ ఎరువు గైడ్:\n• N:P:K నిష్పత్తి చాలా పంటలకు 4:2:1\n• నేల పరీక్ష ప్రకారం వేయండి\n• నత్రజనిని 3 దఫాలలో వేయండి\n👉 చర్య: మీ దగ్గర్లోని కృషి కేంద్రంలో నేల పరీక్ష చేయించుకోండి — ఉచితంగా."
    },
    irrigation: {
      rice: "📘 వరి నీటిపారుదల:\n• మొదటి 30 రోజులు 5 సెమీ నీరు నిలబెట్టండి\n• తిల్లరింగ్ దశలో 2-3 రోజులు నీరు తియ్యండి\n• పక్వత వరకు 3 సెమీ నీరు నిలబెట్టండి\n👉 చర్య: ప్రతిరోజూ పొలంలో నీటి స్థాయి తనిఖీ చేయండి.",
      cotton: "📘 పత్తి నీటిపారుదల:\n• వేసవిలో 7-10 రోజులకు ఒకసారి నీరు పెట్టండి\n• నీరు నిలబడటం వద్దు — వేరు కుళ్ళు వస్తుంది\n• స్క్వేరింగ్ మరియు బాల్ దశలు చాలా ముఖ్యం\n👉 చర్య: డ్రిప్ ఇరిగేషన్ వాడండి — 30% నీరు ఆదా అవుతుంది.",
      wheat: "📘 గోధుమ నీటిపారుదల:\n• 21 రోజులకు (క్రౌన్ రూట్) — చాలా ముఖ్యం\n• 45 రోజులకు (తిల్లరింగ్)\n• 75 రోజులకు (పూత)\n• 90 రోజులకు (గింజ నిండుట)\n👉 చర్య: క్రౌన్ రూట్ నీరు మర్చిపోవద్దు — దిగుబడి 40% తగ్గుతుంది.",
      default: "📘 సాధారణ నీటిపారుదల:\n• పంట దశ మరియు నేల తేమ బట్టి నీరు పెట్టండి\n• అన్ని పంటలలో నీరు నిలబడటం మంచిది కాదు\n• డ్రిప్ లేదా స్ప్రింక్లర్ ఇరిగేషన్ 40% నీరు ఆదా చేస్తుంది\n👉 చర్య: నీరు పెట్టే ముందు నేల తేమ తనిఖీ చేయండి."
    },
    pest: "📘 సాధారణ పురుగు నివారణ:\n• వారానికి రెండుసార్లు పంట పరిశీలించండి\n• పీల్చే పురుగులకు పసుపు అంటుపు ట్రాప్‌లు వాడండి\n• చిమ్మటలు మరియు బోరర్లకు ఫెరోమోన్ ట్రాప్‌లు\n• Economic Threshold Level (ETL) చేరుకున్నప్పుడే పిచికారీ చేయండి\n👉 చర్య: విచక్షణా రహితంగా పురుగు మందులు పిచికారీ చేయవద్దు — మంచి పురుగులు చనిపోతాయి.",
    soil: "📘 నేల ఆరోగ్యం:\n• ప్రతి 2 సంవత్సరాలకు నేల పరీక్ష చేయించుకోండి\n• చాలా పంటలకు ఆదర్శ pH: 6.0–7.5\n• సేంద్రియ పదార్థం వేయండి (FYM 5 టన్నులు/ఎకరా)\n• పచ్చి ఎరువు నేల నిర్మాణాన్ని మెరుగుపరుస్తుంది\n👉 చర్య: మీ దగ్గర్లోని నేల పరీక్ష ప్రయోగశాలను సందర్శించండి — ఉచితంగా.",
    sowing: {
      rice: "📘 వరి విత్తనం వేయు కాలం:\n• ఖరీఫ్ సీజన్: జూన్–జూలై\n• విత్తన మోతాదు: 25 కిలో/ఎకరా (నాటు పద్ధతి)\n• నర్సరీ: 30 రోజుల మొక్కలు\n• అంతరం: 20 సెమీ × 15 సెమీ\n👉 చర్య: మొదటి వర్షాల తర్వాత నాటండి.",
      wheat: "📘 గోధుమ విత్తనం వేయు కాలం:\n• రబీ సీజన్: నవంబర్ 1–30 (ఉత్తమం: నవంబర్ 10–25)\n• విత్తన మోతాదు: 40 కిలో/ఎకరా\n• వరుసల మధ్య: 22.5 సెమీ\n• లోతు: 5–6 సెమీ\n👉 చర్య: డిసెంబర్ 15 తర్వాత ఆలస్యంగా నాటితే దిగుబడి రోజుకు 1% తగ్గుతుంది.",
      default: "📘 విత్తనం వేయు గైడ్:\n• మీ ప్రాంతానికి సిఫార్సు చేయబడిన సీజన్ పాటించండి\n• ప్రభుత్వ అవుట్‌లెట్‌ల నుండి సర్టిఫైడ్ విత్తనాలు వాడండి\n• విత్తన శుద్ధి తప్పనిసరి\n👉 చర్య: వైవిధ్య సిఫార్సు కోసం స్థానిక వ్యవసాయ అధికారిని సంప్రదించండి."
    },
    yellow_leaves: "📘 ఆకులు పసుపు అవడానికి కారణాలు:\n• నత్రజని లోపం → ఎకరాకు 15 కిలో యూరియా వేయండి\n• నీరు నిలబడటం → వెంటనే పొలం నీరు తీయండి\n• ఇనుము లోపం → ఫెర్రస్ సల్ఫేట్ 5g/L పిచికారీ చేయండి\n• వ్యాధి అయితే మచ్చలు ఉంటాయి\n👉 చర్య: ఆకులు సమానంగా పసుపు (పోషక లోపం) లేదా మచ్చలతో (వ్యాధి) ఉన్నాయా అని తనిఖీ చేయండి. ఖచ్చితమైన నిర్ధారణకు ఫోటో అప్‌లోడ్ చేయండి.",
    weather: "🌦️ లైవ్ వాతావరణ సమాచారం మరియు నీటిపారుదల సలహా కోసం Smart Advisory Tab తెరవండి.",
    disease: "📘 పంట రోగ నిర్ధారణకు:\n• పంట ఫోటోను Crop Diagnosis Tab లో అప్‌లోడ్ చేయండి\n• వ్యాధి పేరు, తీవ్రత మరియు చికిత్స చెప్తాం\n👉 చర్య: ఇప్పుడే Crop Diagnosis కి వెళ్ళండి.",
    yield: "📘 పంట దిగుబడి పెంచడానికి:\n• ధృవీకరించబడిన అధిక దిగుబడినిచ్చే రకాలను వాడండి\n• సమతుల్య ఎరువులు (నేల పరీక్ష సిఫార్సు చేయబడింది)\n• సరైన సమయంలో నీటిపారుదల\n👉 చర్య: మీ దగ్గర్లోని కృషి కేంద్రంలో ఉచితంగా నేల పరీక్ష చేయించుకోండి.",
    scheme: "📘 ముఖ్యమైన ప్రభుత్వ పథకాలు:\n• PM-KISAN: సంవత్సరానికి ₹6,000\n• ఫసల్ బీమా యోజన: పంట బీమా\n• కిసాన్ క్రెడిట్ కార్డ్: తక్కువ వడ్డీకి రుణం\n👉 చర్య: దరఖాస్తు చేయడానికి మీ దగ్గర్లోని CSC లేదా వ్యవసాయ కార్యాలయానికి వెళ్లండి."
  }
};

function getDiseaseData(cropType) {
  return KNOWLEDGE_BASE.diseases[cropType] || KNOWLEDGE_BASE.diseases.rice;
}

function detectIntent(q) {
  const lq = q.toLowerCase();
  if (includesAny(lq, ['hi','hello','hey','namaste','హాయ్','నమస్తే','namaskaram','नमस्ते','प्रणाम'])) return 'greeting';
  if (includesAny(lq, ['fertilizer','urea','dap','nutrient','manure','npk','ఎరువు','సార','eruvu','yuria','khatu','खाद','उर्वरक'])) return 'fertilizer';
  if (includesAny(lq, ['water','irrigat','drip','flood','నీళ్ళు','నీరు','nillu','neeru','neellu','సిंचाई','पानी'])) return 'irrigation';
  if (includesAny(lq, ['pest','insect','bug','worm','spray','chemical','పురుగు','కీటకం','purugu','कीट','कीड़ा','दवाई'])) return 'pest';
  if (includesAny(lq, ['soil','ph','organic','compost','loam','నేల','మట్టి','matti','nela','मिट्टी','भूमि'])) return 'soil';
  if (includesAny(lq, ['sow','plant','seed','when to','season','transplant','విత్తు','విత్తనం','vithanam','natu','vittu','बोना','बुवाई','रोपाई','बीज'])) return 'sowing';
  if (includesAny(lq, ['yellow','pale','chlorosis','పసుపు','pasupu','pacha','पीला','पीले'])) return 'yellow_leaves';
  if (includesAny(lq, ['weather','rain','forecast','temperature','humidity','వాతావరణం','వర్షం','varsham','vanalu','मौसम','बारिश'])) return 'weather';
  if (includesAny(lq, ['disease','blight','rust','rot','fungus','virus','spot','రోగం','వ్యాధి','machha','rogam','vyadhi','बीमारी','रोग'])) return 'disease';
  if (includesAny(lq, ['yield','production','increase','improve','దిగుబడి','లాభం','digubadi','उपज','उत्पादन'])) return 'yield';
  if (includesAny(lq, ['government','subsidy','scheme','pm kisan','kisan','పథకం','సర్కార్','పధకాలు','yojana','सरकार'])) return 'scheme';
  
  return 'unknown';
}

function detectCropInQuery(q) {
  const lq = q.toLowerCase();
  if (includesAny(lq, ['rice','paddy','धान','వరి','ధాన్యం','vari','dhan'])) return 'rice';
  if (includesAny(lq, ['wheat','गेहूं','గోధుమ','godhuma'])) return 'wheat';
  if (includesAny(lq, ['cotton','कपास','పత్తి','patti'])) return 'cotton';
  if (includesAny(lq, ['tomato','टमाटर','టమాట','టమాటా','tamata'])) return 'tomato';
  if (includesAny(lq, ['maize','corn','मक्का','మొక్కజొన్న','mokkajonna'])) return 'maize';
  if (includesAny(lq, ['groundnut','peanut','మినుము','వేరుశనగ','verusenaga'])) return 'groundnut';
  if (includesAny(lq, ['chilli','chili','మిర్చి','mirchi'])) return 'chilli';
  if (includesAny(lq, ['sugarcane','గన్నేరు','చెరుకు','cheruku'])) return 'sugarcane';
  return 'default';
}

function getChatResponse(query, lang) {
  const intent = detectIntent(query);
  const crop = detectCropInQuery(query);
  
  // Use the UI language, fallback to English
  const responseData = CHAT_DB[lang] || CHAT_DB['en'];
  
  let response = responseData[intent];

  // If unknown intent but crop is detected, give general crop info
  if (intent === 'unknown' && crop !== 'default') {
    const cropNames = {
      en: { rice: "Rice", wheat: "Wheat", cotton: "Cotton", tomato: "Tomato", maize: "Maize", groundnut: "Groundnut", chilli: "Chilli", sugarcane: "Sugarcane" },
      hi: { rice: "धान", wheat: "गेहूं", cotton: "कपास", tomato: "टमाटर", maize: "मक्का", groundnut: "मूंगफली", chilli: "मिर्च", sugarcane: "गन्ना" },
      te: { rice: "వరి", wheat: "గోధుమ", cotton: "పత్తి", tomato: "టమాటా", maize: "మొక్కజొన్న", groundnut: "వేరుశనగ", chilli: "మిర్చి", sugarcane: "చెరుకు" },
      ta: { rice: "நெல்", wheat: "கோதுமை", cotton: "பருத்தி", tomato: "தக்காளி", maize: "மக்காச்சோளம்", groundnut: "நிலக்கடலை", chilli: "மிளகாய்", sugarcane: "கரும்பு" },
      kn: { rice: "ಭತ್ತ", wheat: "ಗೋಧಿ", cotton: "ಹತ್ತಿ", tomato: "ಟೊಮೆಟೊ", maize: "ಮೆಕ್ಕೆಜೋಳ", groundnut: "ಕಡಲೆಕಾಯಿ", chilli: "ಮೆಣಸಿನಕಾಯಿ", sugarcane: "ಕಬ್ಬು" },
      ml: { rice: "നെല്ല്", wheat: "ഗോതമ്പ്", cotton: "പരുത്തി", tomato: "തക്കാളി", maize: "ചോളം", groundnut: "നിലക്കടല", chilli: "മുളക്", sugarcane: "കരിമ്പ്" },
      mr: { rice: "भात", wheat: "गहू", cotton: "कापूस", tomato: "टोमॅटो", maize: "मका", groundnut: "भुईमूग", chilli: "मिरची", sugarcane: "ऊस" },
      pa: { rice: "ਝੋਨਾ", wheat: "ਕਣਕ", cotton: "ਕਪਾਹ", tomato: "ਟਮਾਟਰ", maize: "ਮੱਕੀ", groundnut: "ਮੂੰਗਫਲੀ", chilli: "ਮਿਰਚ", sugarcane: "ਗੰਨਾ" }
    };
    const cName = (cropNames[lang] && cropNames[lang][crop]) || cropNames['en'][crop];
    
    if (lang === 'hi') return `📘 ${cName} के बारे में:\nमैं ${cName} के लिए खाद, सिंचाई, बुवाई का समय और कीट नियंत्रण में मदद कर सकता हूँ। आप क्या जानना चाहते हैं?`;
    if (lang === 'te') return `📘 ${cName} గురించి:\nనేను ${cName} కోసం ఎరువులు, నీటిపారుదల, విత్తే సమయం మరియు పురుగుల నివారణ గురించి చెప్పగలను. మీకేమి కావాలి?`;
    if (lang === 'ta') return `📘 ${cName} பற்றி:\nநான் ${cName} உரம், நீர்ப்பாசனம் மற்றும் பூச்சி கட்டுப்பாடு பற்றி உதவ முடியும். நீங்கள் என்ன அறிய விரும்புகிறீர்கள்?`;
    if (lang === 'kn') return `📘 ${cName} ಬಗ್ಗೆ:\nನಾನು ${cName} ಗೊಬ್ಬರ, ನೀರಾವರಿ ಮತ್ತು ಕೀಟ ನಿಯಂತ್ರಣದ ಬಗ್ಗೆ ಸಹಾಯ ಮಾಡಬಹುದು. ನಿಮಗೆ ಏನು ಬೇಕು?`;
    if (lang === 'ml') return `📘 ${cName} കുറിച്ച്:\n${cName} വളം, ജലസേചനം, കീടനിയന്ത്രണം എന്നിവയിൽ എനിക്ക് നിങ്ങളെ സഹായിക്കാനാകും. നിങ്ങൾക്ക് എന്താണ് അറിയേണ്ടത്?`;
    if (lang === 'mr') return `📘 ${cName} बद्दल:\nमी ${cName} खत, सिंचन आणि कीड नियंत्रणात मदत करू शकतो. तुम्हाला काय जाणून घ्यायचे आहे?`;
    if (lang === 'pa') return `📘 ${cName} ਬਾਰੇ:\nਮੈਂ ${cName} ਖਾਦ, ਸਿੰਚਾਈ ਅਤੇ ਕੀੜੇ ਕੰਟਰੋਲ ਬਾਰੇ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ। ਤੁਸੀਂ ਕੀ ਜਾਣਨਾ ਚਾਹੁੰਦੇ ਹੋ?`;
    
    return `📘 About ${cName}:\nI can help you with fertilizer, irrigation schedules, sowing times, and pest control for ${cName}. What would you like to know?`;
  }
  
  // If the intent has sub-categories (like crops for fertilizer)
  if (typeof response === 'object') {
    response = response[crop] || response.default;
  }
  
  return response || responseData.unknown;
}

function includesAny(str, keywords) {
  return keywords.some(k => str.includes(k));
}
