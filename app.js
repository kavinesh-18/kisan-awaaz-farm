"use strict";

const translations = {
  en: {
    listening: "Listening… speak now",
    micReady: "Tap to ask by voice",
    micHint: "Your browser may ask for microphone permission.",
    navOpen: "Open navigation",
    navClose: "Close navigation",
    micUnsupported: "Voice input is not supported in this browser. You can type instead.",
    micPermission: "Microphone permission was denied. Check your browser settings or type instead.",
    micError: "Voice input could not start. Please try typing your question.",
    micNoSpeech: "No speech was detected. Tap the microphone and try again.",
    noQuestion: "Please type or ask a question first.",
    speechUnavailable: "Speech output is not available in this browser.",
    speechError: "Speech output could not be played. The answer is still available on screen.",
    cropTips: "Your crop and soil tips will appear here.",
    selectProblem: "Please describe what you have noticed so we can suggest general next steps.",
    problemTitle: "General next steps",
    problemDefault: "Take clear notes of when the change began, which plants are affected, and recent watering or weather. Avoid applying a treatment until the cause is confirmed.",
    problemLeaves: "For leaf colour or spotting changes, note whether the pattern is on older or newer leaves and whether it is spreading. Check soil moisture and inspect both sides of several leaves. Do not apply a pesticide without confirming the cause.",
    problemWater: "Check soil moisture a few centimetres below the surface and make sure water can drain away. Note recent rain and watering. Avoid making a big irrigation change based on leaf appearance alone.",
    problemPest: "Look closely at both sides of leaves and stems, and note the size and spread of any visible insects or damage. If safe, photograph the whole plant and affected area for a local expert. Do not spray until the pest is identified.",
    problemExpert: "For a rapidly spreading, severe, or unfamiliar problem, contact your local agricultural officer or KVK promptly and share clear photos plus your crop and location details.",
    photoOnly: "Photo preview is for your reference only. This prototype does not analyse images or diagnose crop diseases. For severe or spreading problems, contact your local agricultural officer or KVK.",
    imageTooLarge: "Please choose an image smaller than 8 MB.",
    imageReadError: "That image could not be opened. Please choose another image.",
    imageLoaded: "Photo preview added. This prototype does not analyse images or diagnose disease.",
    imageRemoved: "Photo removed.",
    selectedImage: "Selected photo",
    removePhoto: "Remove selected image",
    answerLabel: "A helpful starting point",
    answerDisclaimer: "General demo guidance, not a diagnosis. Confirm advice with a local agricultural expert.",
    problemDisclaimer: "These general suggestions cannot identify the cause or diagnose a crop problem. Uploaded photos are only previewed, not analysed.",
    guidanceDisclaimer: "General pointers only. Local climate, variety, and field conditions matter — confirm with an agricultural officer.",
    sunlightLabel: "Sunlight",
    irrigationLabel: "Irrigation",
    careLabel: "Care",
    notRecognized: "I couldn't recognize that question. Try asking about watering, sunlight, weather, or crop care.",
    responses: {
      water: "Water needs vary with crop stage, soil, and recent rain. Check moisture in the root zone before irrigating; avoid keeping roots waterlogged. These are general pointers, so confirm a schedule with your local agricultural officer.",
      rice: "For paddy, water management depends on the growth stage and your local method. Keep the field appropriately moist rather than assuming it needs continuous deep water, and follow local extension guidance.",
      tomato: "Tomatoes generally do best with consistent moisture, good drainage, and several hours of sunlight. Water near the soil rather than wetting foliage, and monitor plants regularly for changes.",
      sunlight: "Sunlight needs depend on the crop and variety. Many fruiting crops need a sunny site, while local conditions can be intense; check the package or local agricultural guidance for your variety.",
      weather: "This dashboard shows demonstration weather values only, not a live forecast. Please check your local weather service before irrigation, spraying, or planning field work.",
      soil: "Soil needs depend on the crop and field. A soil test is the most useful starting point for nutrient decisions. Ask your local agriculture office about soil testing and recommendations for your area.",
      pest: "I can offer general steps, but this demo cannot diagnose pests or diseases. Inspect several plants, note what is changing, and ask a local agricultural officer or KVK before applying treatments.",
      general: "I can share general crop-care pointers in this demo, but I don't connect to a live AI or local farm database. Try asking about watering, sunlight, soil, weather, or crop care, and confirm important decisions with a local agricultural expert."
    }
  },
  ta: {
    listening: "கேட்கிறது… இப்போது பேசுங்கள்",
    micReady: "குரலில் கேட்கத் தொடுங்கள்",
    micHint: "உங்கள் உலாவி மைக்ரோஃபோன் அனுமதியைக் கேட்கலாம்.",
    navOpen: "வழிசெலுத்தலைத் திறக்கவும்",
    navClose: "வழிசெலுத்தலை மூடவும்",
    micUnsupported: "இந்த உலாவியில் குரல் உள்ளீடு ஆதரிக்கப்படவில்லை. பதிலாகத் தட்டச்சு செய்யலாம்.",
    micPermission: "மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டது. உலாவி அமைப்புகளைச் சரிபார்க்கவும் அல்லது தட்டச்சு செய்யவும்.",
    micError: "குரல் உள்ளீட்டைத் தொடங்க முடியவில்லை. கேள்வியைத் தட்டச்சு செய்து முயற்சிக்கவும்.",
    micNoSpeech: "குரல் எதுவும் கண்டறியப்படவில்லை. மைக்ரோஃபோனைத் தொட்டு மீண்டும் முயற்சிக்கவும்.",
    noQuestion: "முதலில் ஒரு கேள்வியைத் தட்டச்சு செய்யவும் அல்லது கேட்கவும்.",
    speechUnavailable: "இந்த உலாவியில் குரல் வெளியீடு கிடைக்கவில்லை.",
    speechError: "குரல் வெளியீட்டை இயக்க முடியவில்லை. பதில் திரையில் கிடைக்கும்.",
    cropTips: "உங்கள் பயிர் மற்றும் மண் குறிப்புகள் இங்கே தோன்றும்.",
    selectProblem: "பொதுவான அடுத்த படிகளைப் பரிந்துரைக்க நீங்கள் கவனித்ததை விவரிக்கவும்.",
    problemTitle: "பொதுவான அடுத்த படிகள்",
    problemDefault: "மாற்றம் எப்போது தொடங்கியது, எந்தச் செடிகள் பாதிக்கப்பட்டுள்ளன, சமீபத்திய நீர்ப்பாசனம் அல்லது வானிலை ஆகியவற்றைக் குறித்துக் கொள்ளுங்கள். காரணம் உறுதியாகும் முன் சிகிச்சையைப் பயன்படுத்த வேண்டாம்.",
    problemLeaves: "இலை நிறம் அல்லது புள்ளிகளில் மாற்றம் இருந்தால், பழைய அல்லது புதிய இலைகளில் உள்ளதா, பரவுகிறதா என்பதைக் கவனியுங்கள். மண்ணின் ஈரப்பதத்தைச் சரிபார்த்து, பல இலைகளின் இருபுறமும் பாருங்கள். காரணம் தெரியாமல் பூச்சிக்கொல்லி பயன்படுத்த வேண்டாம்.",
    problemWater: "மேற்பரப்புக்கு சில செ.மீ. கீழே மண்ணின் ஈரப்பதத்தைச் சரிபார்த்து, நீர் வடிந்து செல்ல முடியுமா எனப் பாருங்கள். சமீபத்திய மழை மற்றும் நீர்ப்பாசனத்தைக் குறியுங்கள். இலை தோற்றத்தை மட்டும் வைத்து பெரிய நீர்ப்பாசன மாற்றம் செய்ய வேண்டாம்.",
    problemPest: "இலைகள் மற்றும் தண்டுகளின் இருபுறமும் கவனமாகப் பார்த்து, பூச்சிகள் அல்லது சேதத்தின் அளவு மற்றும் பரவலைக் குறியுங்கள். பாதுகாப்பாக இருந்தால், உள்ளூர் நிபுணருக்காக முழுச் செடி மற்றும் பாதிக்கப்பட்ட பகுதியைப் புகைப்படம் எடுக்கவும். பூச்சியை அடையாளம் காணும் முன் தெளிக்க வேண்டாம்.",
    problemExpert: "வேகமாகப் பரவும், கடுமையான அல்லது புதிதான பிரச்சனைக்கு உடனே உள்ளூர் வேளாண் அலுவலர் அல்லது KVK-ஐ அணுகி, தெளிவான புகைப்படங்கள், பயிர் மற்றும் இட விவரங்களைப் பகிரவும்.",
    photoOnly: "புகைப்படம் உங்கள் பார்வைக்காக மட்டுமே. இந்த முன்மாதிரி படங்களை ஆய்வு செய்யவோ பயிர் நோய்களைக் கண்டறியவோ செய்யாது. கடுமையான அல்லது பரவும் பிரச்சனைகளுக்கு உள்ளூர் வேளாண் அலுவலர் அல்லது KVK-ஐ அணுகவும்.",
    imageTooLarge: "8 MB-க்கும் குறைவான படத்தைத் தேர்ந்தெடுக்கவும்.",
    imageReadError: "இந்தப் படத்தைத் திறக்க முடியவில்லை. வேறொரு படத்தைத் தேர்ந்தெடுக்கவும்.",
    imageLoaded: "புகைப்பட முன்னோட்டம் சேர்க்கப்பட்டது. இந்த முன்மாதிரி படங்களை ஆய்வு செய்யவோ நோயைக் கண்டறியவோ செய்யாது.",
    imageRemoved: "புகைப்படம் நீக்கப்பட்டது.",
    selectedImage: "தேர்ந்தெடுத்த புகைப்படம்",
    removePhoto: "தேர்ந்தெடுத்த படத்தை நீக்கவும்",
    answerLabel: "உதவிகரமான தொடக்க வழிகாட்டி",
    answerDisclaimer: "பொதுவான மாதிரி வழிகாட்டுதல் மட்டுமே; நோயறிதல் அல்ல. உள்ளூர் வேளாண் நிபுணரிடம் ஆலோசனை பெறுங்கள்.",
    problemDisclaimer: "இந்தப் பொதுவான பரிந்துரைகள் காரணத்தைக் கண்டறியவோ பயிர் பிரச்சனையை நோயறிதல் செய்யவோ முடியாது. பதிவேற்றிய படங்கள் முன்னோட்டம் மட்டுமே; ஆய்வு செய்யப்படுவதில்லை.",
    guidanceDisclaimer: "பொதுவான குறிப்புகள் மட்டுமே. உள்ளூர் காலநிலை, ரகம் மற்றும் வயல் நிலை முக்கியம் — வேளாண் அலுவலரிடம் உறுதிப்படுத்துங்கள்.",
    sunlightLabel: "சூரிய ஒளி",
    irrigationLabel: "நீர்ப்பாசனம்",
    careLabel: "பராமரிப்பு",
    notRecognized: "கேள்வியைப் புரிந்துகொள்ள முடியவில்லை. நீர்ப்பாசனம், சூரிய ஒளி, வானிலை அல்லது பயிர் பராமரிப்பு பற்றி கேளுங்கள்.",
    responses: {
      water: "பயிர் வளர்ச்சி நிலை, மண் மற்றும் சமீபத்திய மழையைப் பொறுத்து நீர்த் தேவை மாறும். நீர்ப்பாசனத்திற்கு முன் வேர் பகுதியில் ஈரப்பதத்தைச் சரிபார்க்கவும்; வேர்கள் நீரில் மூழ்காமல் பார்த்துக்கொள்ளவும். இவை பொதுவான குறிப்புகள்; உள்ளூர் வேளாண் அலுவலரிடம் அட்டவணையை உறுதிப்படுத்துங்கள்.",
      rice: "நெற்பயிரில் நீர் மேலாண்மை வளர்ச்சி நிலை மற்றும் உள்ளூர் முறையைப் பொறுத்தது. எப்போதும் ஆழமான நீர் தேவை எனக் கருதாமல், வயலைத் தேவையான ஈரத்துடன் வைத்திருந்து உள்ளூர் வேளாண் வழிகாட்டுதலைப் பின்பற்றுங்கள்.",
      tomato: "தக்காளிக்கு பொதுவாக சீரான ஈரப்பதம், நல்ல வடிகால் மற்றும் பல மணி நேர சூரிய ஒளி உதவும். இலைகளை நனைக்காமல் மண்ணருகே தண்ணீர் ஊற்றி, மாற்றங்கள் உள்ளதா எனத் தொடர்ந்து கவனியுங்கள்.",
      sunlight: "சூரிய ஒளித் தேவை பயிர் மற்றும் ரகத்தைப் பொறுத்தது. பல காய்க்கும் பயிர்களுக்கு வெயில் இடம் தேவை; உள்ளூர் வெயில் தீவிரமாக இருக்கலாம் என்பதால் உங்கள் ரகத்திற்கான உள்ளூர் வழிகாட்டுதலைப் பாருங்கள்.",
      weather: "இந்தப் பலகையில் மாதிரி வானிலை எண்கள் மட்டுமே உள்ளன; நேரடி முன்னறிவிப்பு இல்லை. நீர்ப்பாசனம், தெளிப்பு அல்லது வயல் பணிகளைத் திட்டமிட உள்ளூர் வானிலைச் சேவையைப் பாருங்கள்.",
      soil: "மண் தேவை பயிர் மற்றும் வயலைப் பொறுத்தது. ஊட்டச்சத்து முடிவுகளுக்கு மண் பரிசோதனை சிறந்த தொடக்கம். உங்கள் பகுதி பரிந்துரைகளுக்கு உள்ளூர் வேளாண் அலுவலகத்தில் மண் பரிசோதனை பற்றி கேளுங்கள்.",
      pest: "பொதுவான வழிமுறைகளைச் சொல்ல முடியும்; ஆனால் இந்த மாதிரி பூச்சி அல்லது நோயைக் கண்டறியாது. பல செடிகளைச் சோதித்து, மாற்றங்களைக் குறித்துக் கொண்டு சிகிச்சைக்கு முன் உள்ளூர் வேளாண் அலுவலர் அல்லது KVK-ஐ அணுகுங்கள்.",
      general: "இந்த மாதிரியில் பொதுவான பயிர் பராமரிப்பு குறிப்புகளைப் பகிர முடியும்; நேரடி AI அல்லது உள்ளூர் பண்ணைத் தரவுத்தளத்துடன் இணைக்கப்படவில்லை. நீர்ப்பாசனம், சூரிய ஒளி, மண், வானிலை அல்லது பயிர் பராமரிப்பு பற்றி கேட்டு, முக்கிய முடிவுகளை உள்ளூர் வேளாண் நிபுணரிடம் உறுதிப்படுத்துங்கள்."
    }
  }
};

const cropGuides = {
  rice: {
    title: { en: "Rice / paddy", ta: "நெல்" },
    sunlight: { en: "Full sun where possible", ta: "இயன்றவரை முழு வெயில்" },
    irrigation: { en: "Manage water by crop stage and local method; avoid assuming deep standing water is always needed.", ta: "வளர்ச்சி நிலை மற்றும் உள்ளூர் முறைக்கு ஏற்ப நீரை நிர்வகிக்கவும்; எப்போதும் ஆழமான நீர் தேவை எனக் கருத வேண்டாம்." },
    care: { en: "Keep bunds and drainage in good condition; use local extension guidance for nutrients.", ta: "வரப்புகள் மற்றும் வடிகாலைப் பராமரித்து, ஊட்டச்சத்துக்கு உள்ளூர் வேளாண் வழிகாட்டுதலைப் பின்பற்றுங்கள்." }
  },
  tomato: {
    title: { en: "Tomato", ta: "தக்காளி" },
    sunlight: { en: "Sunny site; confirm variety needs", ta: "வெயில் படும் இடம்; ரகத் தேவையை உறுதிப்படுத்தவும்" },
    irrigation: { en: "Aim for even soil moisture and good drainage; water near the base.", ta: "சீரான மண் ஈரப்பதம் மற்றும் நல்ல வடிகாலைப் பேணுங்கள்; செடியின் அடியில் நீர் ஊற்றுங்கள்." },
    care: { en: "Check plants often and avoid wetting foliage when watering.", ta: "செடிகளை அடிக்கடி கவனித்து, நீர்ப்பாசனத்தில் இலைகளை நனைக்காமல் இருங்கள்." }
  },
  millet: {
    title: { en: "Millet", ta: "சிறுதானியம்" },
    sunlight: { en: "Open, sunny field", ta: "திறந்த வெயில் படும் வயல்" },
    irrigation: { en: "Water needs depend on species and rainfall; avoid waterlogging.", ta: "வகை மற்றும் மழையைப் பொறுத்து நீர்த் தேவை மாறும்; நீர் தேங்காமல் பார்த்துக்கொள்ளுங்கள்." },
    care: { en: "Use a locally suitable variety and follow regional sowing advice.", ta: "உள்ளூருக்கு ஏற்ற ரகத்தைத் தேர்ந்தெடுத்து, பகுதி விதைப்பு ஆலோசனையைப் பின்பற்றுங்கள்." }
  },
  groundnut: {
    title: { en: "Groundnut", ta: "நிலக்கடலை" },
    sunlight: { en: "Full sun", ta: "முழு வெயில்" },
    irrigation: { en: "Well-drained soil is important; avoid excess water, especially around harvest.", ta: "நல்ல வடிகால் முக்கியம்; குறிப்பாக அறுவடைக் காலத்தில் அதிக நீரைத் தவிர்க்கவும்." },
    care: { en: "Check soil moisture and follow local guidance for nutrient and harvest timing.", ta: "மண் ஈரப்பதத்தைச் சரிபார்த்து, ஊட்டச்சத்து மற்றும் அறுவடைக்கு உள்ளூர் ஆலோசனையைப் பின்பற்றுங்கள்." }
  },
  banana: {
    title: { en: "Banana", ta: "வாழை" },
    sunlight: { en: "Bright, sunny location", ta: "பிரகாசமான வெயில் படும் இடம்" },
    irrigation: { en: "Maintain moisture without waterlogging; needs vary with soil and weather.", ta: "நீர் தேங்காமல் ஈரப்பதத்தைப் பேணுங்கள்; மண் மற்றும் வானிலைக்கு ஏற்ப தேவை மாறும்." },
    care: { en: "Maintain drainage and ask locally about variety-specific nutrient needs.", ta: "வடிகாலைப் பராமரித்து, ரகத்திற்கான ஊட்டச்சத்து தேவைகளை உள்ளூரில் கேளுங்கள்." }
  }
};

const soilNotes = {
  clay: {
    en: "Heavy soils can hold water longer; check drainage and avoid overwatering.",
    ta: "கனமான மண் நீரை நீண்ட நேரம் தக்கவைக்கலாம்; வடிகாலைச் சரிபார்த்து அதிக நீர்ப்பாசனத்தைத் தவிர்க்கவும்."
  },
  loam: {
    en: "Mixed soils vary; check moisture before watering and keep organic matter balanced.",
    ta: "கலப்பு மண் மாறுபடும்; நீர் ஊற்றும் முன் ஈரப்பதத்தைச் சரிபார்த்து, கரிமப் பொருளைச் சமநிலையில் வைத்திருங்கள்."
  },
  sandy: {
    en: "Light soils may dry quickly; check moisture more often and avoid large, wasteful watering.",
    ta: "இலகுவான மண் விரைவில் காயலாம்; ஈரப்பதத்தை அடிக்கடி சரிபார்த்து, அதிக நீரை வீணாக்க வேண்டாம்."
  },
  unknown: {
    en: "If unsure of soil type, a local soil test can guide water and nutrient decisions.",
    ta: "மண் வகை தெரியாவிட்டால், உள்ளூர் மண் பரிசோதனை நீர் மற்றும் ஊட்டச்சத்து முடிவுகளுக்கு
