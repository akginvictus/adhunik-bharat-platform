/**
 * JanVaani (जनवाणी) & Adhunik Bharat Bhasha Engine
 * Top 10 Scheduled National Languages of Bharat:
 * 1. English (en)
 * 2. हिन्दी (hi) - Hindi
 * 3. বাংলা (bn) - Bengali
 * 4. मराठी (mr) - Marathi
 * 5. తెలుగు (te) - Telugu
 * 6. தமிழ் (ta) - Tamil
 * 7. ગુજરાતી (gu) - Gujarati
 * 8. اردو (ur) - Urdu
 * 9. ಕನ್ನಡ (kn) - Kannada
 * 10. ਪੰਜਾਬੀ (pa) - Punjabi
 */

const BHASHA_CATALOG = {
  hi: {
    code: 'hi',
    name: 'हिन्दी',
    englishName: 'Hindi',
    direction: 'ltr',
    motto: 'संगच्छध्वं संवदध्वं सं वो मनांसि जानताम्',
    mottoMeaning: 'साथ चलें, साथ बोलें, मन मिलकर सत्य जानें (ऋग्वेद १०.१९१.२)',
    unityBannerSub: 'कृषि संप्रभुता · हिन्दू-मुस्लिम-सिख-ईसाई भाईचारा · 140 करोड़ भारतीयों का संप्रभु मंच',
    nav_townsquare: 'मंच',
    nav_townsquare_sub: 'टाउनस्क्वायर',
    nav_chats: 'संवाद',
    nav_chats_sub: 'नागरिक संवाद',
    nav_miniapps: 'सेवा',
    nav_miniapps_sub: 'मिनी-ऐप्स',
    nav_pass: 'पहचान',
    nav_pass_sub: 'डिजिटल पास',
    nav_explore: 'भारत दर्शन',
    nav_pillars: 'ग्यारह संकल्प',
    nav_pay: 'जनपे (UPI)',
    nav_pay_sub: 'UPI एवं रूपे कार्ड',
    nav_theme_dark: 'रात्रि मोड',
    nav_theme_light: 'दिन मोड',
    nav_analytics: 'विश्लेषण केंद्र',
    nav_website: 'पार्टी वेबसाइट',
    nav_post_btn: 'वाणी साझा करें',
    feed_for_you: 'आपके लिए (For You)',
    feed_following: 'अनुसरित (Following)',
    feed_debates: 'नीति विमर्श 🏛️',
    feed_states: 'संसद एवं राज्य 🇮🇳',
    compose_placeholder: 'राष्ट्र निर्माण, नीति या सुधार पर अपने विचार व्यक्त करें…',
    post_voice_btn: 'वाणी पोस्ट करें',
    trends_title: 'भारत में रुझान (Trending)',
    show_more_trends: 'और रुझान देखें',
    who_to_follow: 'प्रमुख प्रतिनिधि एवं विचार',
    citizen_pass_title: 'डिजिटल नागरिक पहचान-पत्र',
    citizen_pass_desc: 'मतदान, जनमत संग्रह एवं डीपी interpret एक्ट २०२३ के तहत सुरक्षित पहचान।',
    republic_title: 'भारत गणराज्य (REPUBLIC OF BHARAT)',
    elector_cred: 'जनवाणी · नागरिक निर्वाचक प्रमाणपत्र',
    lbl_name: 'नागरिक का नाम',
    lbl_elector_id: 'पहचान संख्या (ELECTOR ID)',
    lbl_constituency: 'निर्वाचन क्षेत्र',
    lbl_civic_status: 'नागरिक स्थिति',
    lbl_valid_thru: 'वैधता',
    active_voter: 'सक्रिय मतदाता · श्रेणी १ प्रतिनिधि',
    btn_download_pass: '⬇️ डिजिटल पास डाउनलोड करें (PDF / Apple Wallet)',
    btn_verify_ledger: '🔍 संप्रभु लेजर पर सत्यापित करें',
    aadhaar_verified_title: 'आधार सत्यापित नागरिक (Aadhaar Verified Citizen)',
    btn_view_eaadhaar: '🪪 डिजिटल ई-आधार देखें',
    btn_reverify_otp: '🔄 पुनः सत्यापन / OTP',
    market_title: 'नागरिक बाज़ार (Peer-to-Peer Exchange)',
    market_desc: 'वाहन, गैजेट्स, आवास, ओएनडीसी हस्तशिल्प एवं किसान उपज का सीधा लेन-देन — शून्य दलाली एवं सुरक्षित यूपीआई एस्क्रो।',
    btn_post_ad: '+ मुफ़्त विज्ञापन डालें',
    cat_all: 'सभी वस्तुएं (All)',
    cat_vehicles: '🚗 वाहन एवं कार',
    cat_electronics: '📱 इलेक्ट्रॉनिक्स व लैपटॉप',
    cat_property: '🏡 आवास एवं किराए',
    cat_ondc: '🧶 ओएनडीसी हथकरघा व कला',
    cat_needs: '📢 "मुझे यह चाहिए" (सामुदायिक मांग)',
    cat_kisan: '🌾 किसान उपज',
    btn_pay_upi: '⚡ यूपीआई भुगतान',
    btn_chat: '💬 संवाद करें'
  },

  en: {
    code: 'en',
    name: 'English',
    englishName: 'English',
    direction: 'ltr',
    motto: 'Saṅgacchadhvaṃ Saṃvadadhvaṃ Saṃ Vo Manāṃsi Jānatām',
    mottoMeaning: 'Walk together, speak together, unite in shared purpose (Rigveda 10.191.2)',
    unityBannerSub: 'Agrarian Sovereignty · Hindu-Muslim-Sikh-Christian Fraternity · 1.4 Billion Strong',
    nav_townsquare: 'Townsquare',
    nav_townsquare_sub: 'Public Forum',
    nav_chats: 'Civic Chats',
    nav_chats_sub: 'Direct Dialogue',
    nav_miniapps: 'Seva Apps',
    nav_miniapps_sub: 'Ecosystem',
    nav_pass: 'Citizen Pass',
    nav_pass_sub: 'Sovereign ID',
    nav_explore: 'Explore Bharat',
    nav_pillars: 'Eleven Pillars',
    nav_pay: 'BharatPay (UPI)',
    nav_pay_sub: 'UPI & RuPay Card',
    nav_theme_dark: 'Dark Mode',
    nav_theme_light: 'Light Mode',
    nav_analytics: 'Analytics Suite',
    nav_website: 'Party Website',
    nav_post_btn: 'Post Vaani',
    feed_for_you: 'For you',
    feed_following: 'Following',
    feed_debates: 'Policy Debates 🏛️',
    feed_states: 'Parliament & States 🇮🇳',
    compose_placeholder: 'Speak your mind on policy, national governance or democratic reform…',
    post_voice_btn: 'Post Voice',
    trends_title: 'Trending in Bharat',
    show_more_trends: 'Show more trends',
    who_to_follow: 'Voices & Representatives',
    citizen_pass_title: 'Digital Sovereign Citizen Pass',
    citizen_pass_desc: 'Your cryptographically signed civic identity for voting, referendums, and escrow audits under DPDP Act 2023.',
    republic_title: 'REPUBLIC OF BHARAT',
    elector_cred: 'JANVAANI · CIVIC ELECTOR CREDENTIAL',
    lbl_name: 'CITIZEN NAME',
    lbl_elector_id: 'ELECTOR ID',
    lbl_constituency: 'CONSTITUENCY',
    lbl_civic_status: 'CIVIC STATUS',
    lbl_valid_thru: 'VALID THRU',
    active_voter: 'Active Voter · Tier 1 Citizen Rep',
    btn_download_pass: '⬇️ Download Digital Pass (PDF / Apple Wallet)',
    btn_verify_ledger: '🔍 Verify on Sovereign Ledger',
    aadhaar_verified_title: 'Aadhaar Verified Citizen',
    btn_view_eaadhaar: '🪪 View Digital e-Aadhaar',
    btn_reverify_otp: '🔄 Re-Verify / OTP',
    market_title: 'Citizen Market (Peer-to-Peer Exchange)',
    market_desc: 'Buy, sell, or post community needs for cars, electronics, rentals, ONDC crafts, and farm goods — with instant UPI escrow and zero commission.',
    btn_post_ad: '+ Post Free Ad',
    cat_all: 'All Items',
    cat_vehicles: '🚗 Cars & Vehicles',
    cat_electronics: '📱 Electronics & Laptops',
    cat_property: '🏡 Rentals & Housing',
    cat_ondc: '🧶 ONDC Handloom & Crafts',
    cat_needs: '📢 "I Need This" (Community Needs)',
    cat_kisan: '🌾 Kisan Produce',
    btn_pay_upi: '⚡ Pay via UPI',
    btn_chat: '💬 Chat'
  },

  bn: {
    code: 'bn',
    name: 'বাংলা',
    englishName: 'Bengali',
    direction: 'ltr',
    motto: 'সংগচ্ছধ্বং সংবদধ্বং সং বো মনাংসি জানতাম্',
    mottoMeaning: 'একত্রে চলো, একসুরে কথা বলো, সম্মিলিত জ্ঞানে জাগ্রত হও (ঋগ্বেদ ১০.১৯১.২)',
    unityBannerSub: 'কৃষি সার্বভৌমত্ব · হিন্দু-মুসলিম-শিখ-খ্রিস্টান ভ্রাতৃত্ব · ১৪০ কোটি ভারতীয়ের মিলনমঞ্চ',
    nav_townsquare: 'মঞ্চ',
    nav_townsquare_sub: 'টাউনস্কয়ার',
    nav_chats: 'সংবাদ',
    nav_chats_sub: 'নাগরিক বার্তালাপ',
    nav_miniapps: 'সেবা',
    nav_miniapps_sub: 'মিনি-অ্যাপ্স',
    nav_pass: 'পরিচয়',
    nav_pass_sub: 'নাগরিক পাস',
    nav_explore: 'ভারত অন্বেষণ',
    nav_pillars: 'এগারোটি স্তম্ভ',
    nav_pay: 'ভারতপে (UPI)',
    nav_pay_sub: 'ইউপিআই ও কার্ড',
    nav_theme_dark: 'রাত্রি মোড',
    nav_theme_light: 'দিবা মোড',
    nav_analytics: 'বিশ্লেষণ কেন্দ্র',
    nav_website: 'পার্টি ওয়েবসাইট',
    nav_post_btn: 'বাণী প্রকাশ করুন',
    feed_for_you: 'আপনার জন্য (For You)',
    feed_following: 'অনুসরণ করছেন',
    feed_debates: 'নীতি বিতর্ক 🏛️',
    feed_states: 'সংসদ ও রাজ্যসমূহ 🇮🇳',
    compose_placeholder: 'জাতীয় নীতি, শাসনসংস্কার বা ভবিষ্যৎ বিনির্মাণ নিয়ে আপনার মতামত জানান…',
    post_voice_btn: 'কণ্ঠ পোস্ট করুন',
    trends_title: 'ভারতে ট্রেন্ডিং (Trending)',
    show_more_trends: 'আরও ট্রেন্ড দেখুন',
    who_to_follow: 'প্রতিনিধি ও বিশিষ্ট কণ্ঠ',
    citizen_pass_title: 'ডিজিটাল নাগরিক পরিচয়পত্র',
    citizen_pass_desc: 'ডিপিডিপি আইন ২০২৩ অনুযায়ী ভোট ও গণভোটের সার্বভৌমিক পরিচয়পত্র।',
    republic_title: 'ভারত প্রজাতন্ত্র (REPUBLIC OF BHARAT)',
    elector_cred: 'জনবাণী · নাগরিক নির্বাচক প্রমাণপত্র',
    lbl_name: 'নাগরিকের নাম',
    lbl_elector_id: 'নির্বাচক পরিচয় নম্বর',
    lbl_constituency: 'নির্বাচনী ক্ষেত্র',
    lbl_civic_status: 'নাগরিক মর্যাদা',
    lbl_valid_thru: 'মেয়াদ',
    active_voter: 'সক্রিয় ভোটার · প্রথম শ্রেণি প্রতিনিধি',
    btn_download_pass: '⬇️ ডিজিটাল পাস ডাউনলোড করুন',
    btn_verify_ledger: '🔍 সার্বভৌমিক লেজারে যাচাই করুন',
    aadhaar_verified_title: 'আধার যাচাইকৃত নাগরিক',
    btn_view_eaadhaar: '🪪 ডিজিটাল ই-আধার দেখুন',
    btn_reverify_otp: '🔄 পুনঃযাচাই / OTP',
    market_title: 'নাগরিক বাজার (Citizen Market)',
    market_desc: 'গাড়ি, গ্যাজেট, বাসস্থান, ওএনডিসি তাঁত ও হস্তশিল্পের প্রত্যক্ষ কেনাবেচা — শূন্য কমিশন ও ইউপিআই এসক্রো।',
    btn_post_ad: '+ বিনামূল্যে বিজ্ঞাপন দিন',
    cat_all: 'সকল সামগ্রী',
    cat_vehicles: '🚗 গাড়ি ও যানবাহন',
    cat_electronics: '📱 ইলেকট্রনিক্স ও ল্যাপটপ',
    cat_property: '🏡 ভাড়া ও বাসস্থান',
    cat_ondc: '🧶 ওএনডিসি হস্তশিল্প',
    cat_needs: '📢 "আমার এটি প্রয়োজন"',
    cat_kisan: '🌾 কৃষকের শস্য',
    btn_pay_upi: '⚡ ইউপিআই পেমেন্ট',
    btn_chat: '💬 বার্তা পাঠান'
  },

  mr: {
    code: 'mr',
    name: 'मराठी',
    englishName: 'Marathi',
    direction: 'ltr',
    motto: 'संगच्छध्वं संवदध्वं सं वो मनांसि जानताम्',
    mottoMeaning: 'एकत्र चाला, एकत्र बोला, मने एकत्र आणून ज्ञान संपादन करा (ऋग्वेद १०.१९१.२)',
    unityBannerSub: 'कृषी सार्वभौमत्व · हिंदू-मुस्लिम-शीख-ख्रिश्चन बंधुभाव · १४० कोटी भारतीयांचा आवाज',
    nav_townsquare: 'मंच',
    nav_townsquare_sub: 'टाऊनस्क्वेअर',
    nav_chats: 'संवाद',
    nav_chats_sub: 'नागरिक संवाद',
    nav_miniapps: 'सेवा',
    nav_miniapps_sub: 'मिनी-अ‍ॅप्स',
    nav_pass: 'ओळख',
    nav_pass_sub: 'नागरिक पास',
    nav_explore: 'भारत दर्शन',
    nav_pillars: 'अकरा आधारस्तंभ',
    nav_pay: 'भारतपे (UPI)',
    nav_pay_sub: 'युपीआय व रूपे कार्ड',
    nav_theme_dark: 'रात्र मोड',
    nav_theme_light: 'दिवस मोड',
    nav_analytics: 'विश्लेषण कक्ष',
    nav_website: 'पार्टी संकेतस्थळ',
    nav_post_btn: 'वाणी मांडणी करा',
    feed_for_you: 'तुमच्यासाठी (For You)',
    feed_following: 'फॉलो केलेले',
    feed_debates: 'धोरणात्मक चर्चा 🏛️',
    feed_states: 'संसद व राज्ये 🇮🇳',
    compose_placeholder: 'राष्ट्र उभारणी, धोरण किंवा सामाजिक सुधारणेवर तुमचे मत मांडा…',
    post_voice_btn: 'वाणी पोस्ट करा',
    trends_title: 'भारतातील ट्रेंड्स (Trending)',
    show_more_trends: 'अधिक ट्रेंड्स पहा',
    who_to_follow: 'लोकप्रतिनिधी व मार्गदर्शक',
    citizen_pass_title: 'डिजिटल नागरिक ओळखपत्र',
    citizen_pass_desc: 'मतदान आणि लोकनिर्णयासाठी डीपी interpret कायदा २०२३ अंतर्गत सुरक्षित ओळख.',
    republic_title: 'भारतीय प्रजासत्ताक (REPUBLIC OF BHARAT)',
    elector_cred: 'जनवाणी · नागरिक मतदार प्रमाणपत्र',
    lbl_name: 'नागरिकाचे नाव',
    lbl_elector_id: 'मतदार ओळख क्रमांक',
    lbl_constituency: 'मतदारसंघ',
    lbl_civic_status: 'नागरी दर्जा',
    lbl_valid_thru: 'वैधता',
    active_voter: 'सक्रिय मतदार · श्रेणी १ प्रतिनिधी',
    btn_download_pass: '⬇️ डिजिटल पास डाउनलोड करा',
    btn_verify_ledger: '🔍 लेजरवर पडताळणी करा',
    aadhaar_verified_title: 'आधार पडताळणीकृत नागरिक',
    btn_view_eaadhaar: '🪪 डिजिटल ई-आधार पहा',
    btn_reverify_otp: '🔄 पुनश्च पडताळणी / OTP',
    market_title: 'नागरिक बाजारपेठ (Citizen Market)',
    market_desc: 'वाहने, इलेक्ट्रॉनिक्स, घरे आणि शेतमाल थेट खरेदी-विक्री — शून्य कमिशन व युपीआय एस्क्रो.',
    btn_post_ad: '+ मोफत जाहिरात द्या',
    cat_all: 'सर्व वस्तू',
    cat_vehicles: '🚗 वाहने आणि कार',
    cat_electronics: '📱 इलेक्ट्रॉनिक्स व लॅपटॉप',
    cat_property: '🏡 घरे व भाडेतत्वावर',
    cat_ondc: '🧶 ओएनडीसी हातमाग व कला',
    cat_needs: '📢 "मला हे हवे आहे"',
    cat_kisan: '🌾 शेतकरी थेट शेतमाल',
    btn_pay_upi: '⚡ UPI द्वारे पैसे भरा',
    btn_chat: '💬 चॅट करा'
  },

  te: {
    code: 'te',
    name: 'తెలుగు',
    englishName: 'Telugu',
    direction: 'ltr',
    motto: 'సంగచ్ఛధ్వం సంవదధ్వం సం వో మనాంసి జానతామ్',
    mottoMeaning: 'కలసి నడుద్దాం, కలసి మాట్లాడదాం, మనసులను ఏకతాటిపై నిలుపుదాం (ఋగ్వేదం 10.191.2)',
    unityBannerSub: 'వ్యవసాయ సార్వభౌమాధికారం · హిందూ-ముస్లిం-సిక్కు-క్రైస్తవ సోదరభావం · 140 కోట్ల భారతీయుల వేదిక',
    nav_townsquare: 'వేదిక',
    nav_townsquare_sub: 'టౌన్‌స్క్వేర్',
    nav_chats: 'సంవాదం',
    nav_chats_sub: 'పౌర సంభాషణ',
    nav_miniapps: 'సేవ',
    nav_miniapps_sub: 'మినీ యాప్‌లు',
    nav_pass: 'గుర్తింపు',
    nav_pass_sub: 'సిటిజెన్ పాస్',
    nav_explore: 'భారత దర్శనం',
    nav_pillars: 'పదకొండు స్తంభాలు',
    nav_pay: 'భారత్‌పే (UPI)',
    nav_pay_sub: 'యూపీఐ & రూపే కార్డ్',
    nav_theme_dark: 'రాత్రి మోడ్',
    nav_theme_light: 'పగటి మోడ్',
    nav_analytics: 'విశ్లేషణల కేంద్రం',
    nav_website: 'పార్టీ వెబ్‌సైట్',
    nav_post_btn: 'వాణిని పోస్ట్ చేయండి',
    feed_for_you: 'మీ కోసం (For you)',
    feed_following: 'అనుసరిస్తున్నవి',
    feed_debates: 'విధాన చర్చలు 🏛️',
    feed_states: 'పార్లమెంటు & రాష్ట్రాలు 🇮🇳',
    compose_placeholder: 'జాతి నిర్మాణం, విధానాలు మరియు సంస్కరణలపై మీ అభిప్రాయాన్ని తెలపండి…',
    post_voice_btn: 'వాయిస్ పోస్ట్ చేయండి',
    trends_title: 'భారత్‌లో ట్రెండింగ్',
    show_more_trends: 'మరిన్ని ట్రెండ్‌లు చూడండి',
    who_to_follow: 'ప్రజా ప్రతినిధులు & ప్రముఖులు',
    citizen_pass_title: 'డిజిటల్ పౌర గుర్తింపు పత్రం',
    citizen_pass_desc: 'ఓటింగ్ మరియు ప్రజాభిప్రాయ సేకరణ కోసం అధికారిక డిజిటల్ గుర్తింపు.',
    republic_title: 'భారత గణతంత్రం (REPUBLIC OF BHARAT)',
    elector_cred: 'జనవాణి · పౌర ఓటరు ఆధారపత్రం',
    lbl_name: 'పౌరుని పేరు',
    lbl_elector_id: 'ఓటరు గుర్తింపు సంఖ్య',
    lbl_constituency: 'నియోజకవర్గం',
    lbl_civic_status: 'పౌర హోదా',
    lbl_valid_thru: 'చెల్లుబాటు',
    active_voter: 'క్రియాశీల ఓటరు · టైర్ 1 పౌర ప్రతినిధి',
    btn_download_pass: '⬇️ డిజిటల్ పాస్ డౌన్‌లోడ్ చేసుకోండి',
    btn_verify_ledger: '🔍 సార్వభౌమ లెడ్జర్‌పై తనిఖీ చేయండి',
    aadhaar_verified_title: 'ఆధార్ ధృవీకరించబడిన పౌరుడు',
    btn_view_eaadhaar: '🪪 డిజిటల్ ఈ-ఆధార్ చూడండి',
    btn_reverify_otp: '🔄 తిరిగి ధృవీకరించు / OTP',
    market_title: 'పౌర మార్కెట్ (Citizen Market)',
    market_desc: 'వాహనాలు, ఎలక్ట్రానిక్స్, ఇళ్లు, ONDC హస్తకళలు, వ్యవసాయ ఉత్పత్తుల ప్రత్యక్ష క్రయవిక్రయాలు — సున్నా కమీషన్.',
    btn_post_ad: '+ ఉచిత ప్రకటన వేయండి',
    cat_all: 'అన్ని వస్తువులు',
    cat_vehicles: '🚗 వాహనాలు & కార్లు',
    cat_electronics: '📱 ఎలక్ట్రానిక్స్ & ల్యాప్‌టాప్‌లు',
    cat_property: '🏡 అద్దెలు & నివాసాలు',
    cat_ondc: '🧶 ONDC చేనేత కళలు',
    cat_needs: '📢 "నాకు ఇది కావాలి"',
    cat_kisan: '🌾 రైతు ఉత్పత్తులు',
    btn_pay_upi: '⚡ UPI చెల్లింపు',
    btn_chat: '💬 సంభాషించండి'
  },

  ta: {
    code: 'ta',
    name: 'தமிழ்',
    englishName: 'Tamil',
    direction: 'ltr',
    motto: 'சங்கச்சத்வம் சம்வதத்வம் சம் வோ மனாம்ஸி ஜானதாம்',
    mottoMeaning: 'ஒன்றாக நடப்போம், ஒன்றாகப் பேசுவோம், ஒன்றுபட்ட அறிவோடு வாழ்வோம் (ரிக்வேதம் 10.191.2)',
    unityBannerSub: 'விவசாய இறையாண்மை · இந்து-முஸ்லிம்-சீக்கிய-கிறிஸ்தவ சகோதரத்துவம் · 140 கோடி பாரதியர் அரங்கு',
    nav_townsquare: 'அரங்கம்',
    nav_townsquare_sub: 'பொது அரங்கம்',
    nav_chats: 'உரையாடல்',
    nav_chats_sub: 'குடிமக்கள் அரட்டை',
    nav_miniapps: 'சேவை',
    nav_miniapps_sub: 'மினி செயலிகள்',
    nav_pass: 'அடையாளம்',
    nav_pass_sub: 'குடிமக்கள் அட்டை',
    nav_explore: 'பாரத உலா',
    nav_pillars: 'பதினொரு தூண்கள்',
    nav_pay: 'பாரத்பே (UPI)',
    nav_pay_sub: 'யூபிஐ & ரூபே அட்டை',
    nav_theme_dark: 'இரவு முறைமை',
    nav_theme_light: 'பகல் முறைமை',
    nav_analytics: 'பகுப்பாய்வு தளம்',
    nav_website: 'கட்சி தளம்',
    nav_post_btn: 'குரல் பதிவு செய்',
    feed_for_you: 'உங்களுக்காக (For you)',
    feed_following: 'பின்தொடர்பவை',
    feed_debates: 'கொள்கை விவாதங்கள் 🏛️',
    feed_states: 'நாடாளுமன்றம் & மாநிலங்கள் 🇮🇳',
    compose_placeholder: 'தேசக் கட்டமைப்பு, கொள்கை அல்லது சமுதாய சீர்திருத்தம் குறித்து உங்கள் கருத்துக்களை பகிருங்கள்…',
    post_voice_btn: 'கருத்தை பதிவிடு',
    trends_title: 'பாரதத்தில் ட்ரெண்டிங்',
    show_more_trends: 'மேலும் ட்ரெண்டுகளை காண்க',
    who_to_follow: 'மக்கள் பிரதிநிதிகள் & சிந்தனையாளர்கள்',
    citizen_pass_title: 'டிஜிட்டல் குடியுரிமை அடையாள அட்டை',
    citizen_pass_desc: 'வாக்களிப்பு மற்றும் குடிமக்கள் தணிக்கைக்கான பாதுகாப்பான அடையாளச் சான்று.',
    republic_title: 'இந்தியக் குடியரசு (REPUBLIC OF BHARAT)',
    elector_cred: 'ஜனவாணி · வாக்காளர் சான்றளிப்பு',
    lbl_name: 'குடிமகன் பெயர்',
    lbl_elector_id: 'வாக்காளர் அடையாள எண்',
    lbl_constituency: 'தொகுதி',
    lbl_civic_status: 'குடிமக்கள் தகுதி',
    lbl_valid_thru: 'செல்லுபடியாகும் காலம்',
    active_voter: 'செயலில் உள்ள வாக்காளர் · நிலை 1 பிரதிநிதி',
    btn_download_pass: '⬇️ டிஜிட்டல் பாஸ் பதிவிறக்கம் செய்க',
    btn_verify_ledger: '🔍 இறையாண்மை லெட்ஜரில் சரிபார்க்கவும்',
    aadhaar_verified_title: 'ஆதார் சரிபார்க்கப்பட்ட குடிமகன்',
    btn_view_eaadhaar: '🪪 டிஜிட்டல் இ-ஆதார் காண்க',
    btn_reverify_otp: '🔄 மீண்டும் சரிபார் / OTP',
    market_title: 'குடிமக்கள் சந்தை (Citizen Market)',
    market_desc: 'வாகனங்கள், எலெக்ட்ரானிக்ஸ், வாடகை வீடுகள், ONDC கைத்தறி மற்றும் உழவர் விளைபொருட்கள் — 0% தரகு கட்டணம்.',
    btn_post_ad: '+ இலவச விளம்பரம் செய்',
    cat_all: 'அனைத்து பொருட்கள்',
    cat_vehicles: '🚗 வாகனங்கள் & கார்கள்',
    cat_electronics: '📱 எலெக்ட்ரானிக்ஸ் & மடிக்கணினி',
    cat_property: '🏡 வாடகை வீடுகள்',
    cat_ondc: '🧶 ONDC கைத்தறி பொருட்கள்',
    cat_needs: '📢 "எனக்கு இது தேவை"',
    cat_kisan: '🌾 உழவர் விளைபொருட்கள்',
    btn_pay_upi: '⚡ UPI வழி செலுத்துக',
    btn_chat: '💬 உரையாடுக'
  },

  gu: {
    code: 'gu',
    name: 'ગુજરાતી',
    englishName: 'Gujarati',
    direction: 'ltr',
    motto: 'સંગચ્છધ્વં સંવદધ્વં સં વો મનાંસિ જાનતામ્',
    mottoMeaning: 'સાથે ચાલો, સાથે બોલો, મન મેળવીને સત્ય જાણો (ઋગ્વેદ ૧૦.૧૯૧.૨)',
    unityBannerSub: 'કૃષિ સાર્વભૌમત્વ · હિન્દુ-મુસ્લિમ-શીખ-ઈસાઈ બંધુતા · ૧૪૦ કરોડ ભારતીયોનું મંચ',
    nav_townsquare: 'મંચ',
    nav_townsquare_sub: 'ટાઉનસ્ક્વેર',
    nav_chats: 'સંવાદ',
    nav_chats_sub: 'નાગરિક ચર્ચા',
    nav_miniapps: 'સેવા',
    nav_miniapps_sub: 'મિની-એપ્સ',
    nav_pass: 'ઓળખ',
    nav_pass_sub: 'નાગરિક પાસ',
    nav_explore: 'ભારત દર્શન',
    nav_pillars: 'અગિયાર સ્તંભો',
    nav_pay: 'ભારતપે (UPI)',
    nav_pay_sub: 'યુપીઆઈ અને રૂપે કાર્ડ',
    nav_theme_dark: 'રાત્રિ મોડ',
    nav_theme_light: 'દિવસ મોડ',
    nav_analytics: 'વિશ્લેષણ કક્ષ',
    nav_website: 'પાર્ટી વેબસાઇટ',
    nav_post_btn: 'વાણી રજૂ કરો',
    feed_for_you: 'તમારા માટે (For you)',
    feed_following: 'ફોલો કરેલ',
    feed_debates: 'નીતિગત ચર્ચાઓ 🏛️',
    feed_states: 'સંસદ અને રાજ્યો 🇮🇳',
    compose_placeholder: 'રાષ્ટ્ર નિર્માણ, નીતિ કે સામાજિક સુધારા પર તમારા વિચારો રજૂ કરો…',
    post_voice_btn: 'વાણી પોસ્ટ કરો',
    trends_title: 'ભારતમાં ટ્રેન્ડિંગ',
    show_more_trends: 'વધુ ટ્રેન્ડ્સ જુઓ',
    who_to_follow: 'જનપ્રતિનિધિઓ અને અગ્રણીઓ',
    citizen_pass_title: 'ડિજિટલ નાગરિક ઓળખપત્ર',
    citizen_pass_desc: 'મતદાન અને લોકમત માટે ડીપીડીપી એક્ટ ૨૦૨૩ અંતર્ગત અધિકૃત ઓળખ.',
    republic_title: 'ભારતીય ગણરાજ્ય (REPUBLIC OF BHARAT)',
    elector_cred: 'જનવાણી · નાગરિક મતદાર પ્રમાણપત્ર',
    lbl_name: 'નાગરિકનું નામ',
    lbl_elector_id: 'મતદાર ઓળખ નંબર',
    lbl_constituency: 'મતવિસ્તાર',
    lbl_civic_status: 'નાગરિક દરજ્જો',
    lbl_valid_thru: 'માન્યતા',
    active_voter: 'સક્રિય મતદાર · વર્ગ ૧ પ્રતિનિધિ',
    btn_download_pass: '⬇️ ડિજિટલ પાસ ડાઉનલોડ કરો',
    btn_verify_ledger: '🔍 લેજર પર ખરાઈ કરો',
    aadhaar_verified_title: 'આધાર પ્રમાણિત નાગરિક',
    btn_view_eaadhaar: '🪪 ડિજિટલ ઈ-આધાર જુઓ',
    btn_reverify_otp: '🔄 પુનઃ ખરાઈ / OTP',
    market_title: 'નાગરિક બજાર (Citizen Market)',
    market_desc: 'વાહનો, ઇલેક્ટ્રોનિક્સ, મકાન ભાડું, ONDC હસ્તકળા અને ખેતપેદાશની સીધી લેવડ-દેવડ — શૂન્ય દલાલી.',
    btn_post_ad: '+ મફત જાહેરાત આપો',
    cat_all: 'તમામ વસ્તુઓ',
    cat_vehicles: '🚗 વાહનો અને કાર',
    cat_electronics: '📱 ઇલેક્ટ્રોનિક્સ અને લેપટોપ',
    cat_property: '🏡 મકાન અને ભાડું',
    cat_ondc: '🧶 ONDC હાથવણાટ અને કલા',
    cat_needs: '📢 "મને આ જોઈએ છે"',
    cat_kisan: '🌾 ખેડૂત પેદાશ',
    btn_pay_upi: '⚡ UPI દ્વારા ચૂકવો',
    btn_chat: '💬 ચેટ કરો'
  },

  ur: {
    code: 'ur',
    name: 'اردو',
    englishName: 'Urdu',
    direction: 'rtl',
    motto: 'سنگچھدھوم سموددھوم سم وو منانسی جانتام',
    mottoMeaning: 'ایک ساتھ چلو، ایک ساتھ بولو، دلوں کو متحد کر کے علم حاصل کرو (رگ وید)',
    unityBannerSub: 'زرعی خودمختاری · ہندو، مسلم، سکھ، عیسائی اخوت · 140 کروڑ شہریوں کا پلیٹ فارم',
    nav_townsquare: 'منچ / ایوان',
    nav_townsquare_sub: 'پبلک فورم',
    nav_chats: 'مکالمہ',
    nav_chats_sub: 'شہری گفتگو',
    nav_miniapps: 'خدمت',
    nav_miniapps_sub: 'ایپس',
    nav_pass: 'شناخت',
    nav_pass_sub: 'شہری پاس',
    nav_explore: 'بھارت کا سفر',
    nav_pillars: 'گیارہ ستون',
    nav_pay: 'بھارت پے (UPI)',
    nav_pay_sub: 'یو پی آئی اور کارڈ',
    nav_theme_dark: 'نائٹ موڈ',
    nav_theme_light: 'ڈے موڈ',
    nav_analytics: 'تجزیاتی مرکز',
    nav_website: 'پارٹی ویب سائٹ',
    nav_post_btn: 'آواز بلند کریں',
    feed_for_you: 'آپ کے لیے',
    feed_following: 'پیروی کردہ',
    feed_debates: 'پالیسی مباحثے 🏛️',
    feed_states: 'پارلیمنٹ اور ریاستیں 🇮🇳',
    compose_placeholder: 'تعمیر وطن، اصلاحات یا پالیسی پر اپنی رائے کا اظہار کریں…',
    post_voice_btn: 'آواز پوسٹ کریں',
    trends_title: 'بھارت میں ٹرینڈنگ',
    show_more_trends: 'مزید ٹرینڈز دیکھیں',
    who_to_follow: 'معزز نمائندگان اور مفکرین',
    citizen_pass_title: 'ڈیجیٹل شہری شناختی کارڈ',
    citizen_pass_desc: 'حق رائے دہی اور شفافیت کے لیے ڈی پی ڈی پی ایکٹ 2023 کے تحت سند۔',
    republic_title: 'جمہوریہ بھارت (REPUBLIC OF BHARAT)',
    elector_cred: 'جن وانی · شہری الیکٹر کریڈینشل',
    lbl_name: 'شہری کا نام',
    lbl_elector_id: 'شناختی نمبر',
    lbl_constituency: 'انتخابی حلقہ',
    lbl_civic_status: 'شہری حیثیت',
    lbl_valid_thru: 'میعاد',
    active_voter: 'سرگرم ووٹر · درجہ اول شہری نمائندہ',
    btn_download_pass: '⬇️ ڈیجیٹل پاس ڈاؤن لوڈ کریں',
    btn_verify_ledger: '🔍 خودمختار لیجر پر تصدیق کریں',
    aadhaar_verified_title: 'آدھار تصدیق شدہ شہری',
    btn_view_eaadhaar: '🪪 ڈیجیٹل ای-آدھار دیکھیں',
    btn_reverify_otp: '🔄 دوبارہ تصدیق / OTP',
    market_title: 'شہری بازار (Citizen Market)',
    market_desc: 'گاڑیاں، الیکٹرانکس، مکانات، دستکاری اور کسانوں کی پیداوار کی براہ راست خرید و فروخت — بغیر کمیشن۔',
    btn_post_ad: '+ مفت اشتہار پوسٹ کریں',
    cat_all: 'تمام اشیاء',
    cat_vehicles: '🚗 گاڑیاں اور کاریں',
    cat_electronics: '📱 الیکٹرانکس اور لیپ ٹاپ',
    cat_property: '🏡 کرایہ اور رہائش',
    cat_ondc: '🧶 دستکاری اور کھڈی',
    cat_needs: '📢 "مجھے یہ درکار ہے"',
    cat_kisan: '🌾 کسان پیداوار',
    btn_pay_upi: '⚡ یو پی آئی کے ذریعے ادائیگی',
    btn_chat: '💬 گفتگو کریں'
  },

  kn: {
    code: 'kn',
    name: 'ಕನ್ನಡ',
    englishName: 'Kannada',
    direction: 'ltr',
    motto: 'ಸಂಗಚ್ಛಧ್ವಂ ಸಂವದಧ್ವಂ ಸಂ ವೋ ಮನಾಂಸಿ ಜಾನತಾಮ್',
    mottoMeaning: 'ಜೊತೆಯಾಗಿ ನಡೆಯೋಣ, ಜೊತೆಯಾಗಿ ಮಾತನಾಡೋಣ, ಒಮ್ಮನಸ್ಸಿನಿಂದ ಸತ್ಯವನ್ನರಿಯೋಣ (ಋಗ್ವೇದ 10.191.2)',
    unityBannerSub: 'ಕೃಷಿ ಸಾರ್ವಭೌಮತೆ · ಹಿಂದೂ-ಮುಸ್ಲಿಂ-ಸಿಖ್-ಕ್ರಿಶ್ಚಿಯನ್ ಸೌಹಾರ್ದತೆ · 140 ಕೋಟಿ ಭಾರತೀಯರ ವೇದಿಕೆ',
    nav_townsquare: 'ವೇದಿಕೆ',
    nav_townsquare_sub: 'ಟೌನ್‌ಸ್ಕ್ವೇರ್',
    nav_chats: 'ಸಂವಾದ',
    nav_chats_sub: 'ನಾಗರಿಕ ಸಂಭಾಷಣೆ',
    nav_miniapps: 'ಸೇವೆ',
    nav_miniapps_sub: 'ಮಿನಿ-ಆ್ಯಪ್‌ಗಳು',
    nav_pass: 'ಗುರುತು',
    nav_pass_sub: 'ಸಿಟಿಜನ್ ಪಾಸ್',
    nav_explore: 'ಭಾರತ ದರ್ಶನ',
    nav_pillars: 'ಹನ್ನೊಂದು ಸ್ತಂಭಗಳು',
    nav_pay: 'ಭಾರತ್‌ಪೇ (UPI)',
    nav_pay_sub: 'ಯುಪಿಐ ಮತ್ತು ಕಾರ್ಡ್',
    nav_theme_dark: 'ರಾತ್ರಿ ಮೋಡ್',
    nav_theme_light: 'ಹಗಲು ಮೋಡ್',
    nav_analytics: 'ವಿಶ್ಲೇಷಣಾ ಕೇಂದ್ರ',
    nav_website: 'ಪಾರ್ಟಿ ವೆಬ್‌ಸೈಟ್',
    nav_post_btn: 'ವಾಣಿ ಹಂಚಿಕೊಳ್ಳಿ',
    feed_for_you: 'ನಿಮಗಾಗಿ (For you)',
    feed_following: 'ಹಿಂಬಾಲಿಸುತ್ತಿರುವುದು',
    feed_debates: 'ನೀತಿ ಸಂವಾದಗಳು 🏛️',
    feed_states: 'ಸಂಸತ್ತು ಮತ್ತು ರಾಜ್ಯಗಳು 🇮🇳',
    compose_placeholder: 'ರಾಷ್ಟ್ರ ನಿರ್ಮಾಣ, ನೀತಿ ಅಥವಾ ಆಡಳಿತ ಸುಧಾರಣೆಗಳ ಕುರಿತು ನಿಮ್ಮ ಅನಿಸಿಕೆಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ…',
    post_voice_btn: 'ಧ್ವನಿ ಪೋಸ್ಟ್ ಮಾಡಿ',
    trends_title: 'ಭಾರತದಲ್ಲಿ ಟ್ರೆಂಡಿಂಗ್',
    show_more_trends: 'ಇನ್ನಷ್ಟು ಟ್ರೆಂಡ್‌ಗಳನ್ನು ನೋಡಿ',
    who_to_follow: 'ಜನಪ್ರತಿನಿಧಿಗಳು & ಗಣ್ಯರು',
    citizen_pass_title: 'ಡಿಜಿಟಲ್ ನಾಗರಿಕ ಗುರುತಿನ ಚೀಟಿ',
    citizen_pass_desc: 'ಮತದಾನ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಲೆಕ್ಕಪರಿಶೋಧನೆಗಾಗಿ ಅಧಿಕೃತ ಡಿಜಿಟಲ್ ಗುರುತು.',
    republic_title: 'ಭಾರತ ಗಣರಾಜ್ಯ (REPUBLIC OF BHARAT)',
    elector_cred: 'ಜನವಾಣಿ · ನಾಗರಿಕ ಮತದಾರ ಪ್ರಮಾಣಪತ್ರ',
    lbl_name: 'ನಾಗರಿಕನ ಹೆಸರು',
    lbl_elector_id: 'ಮತದಾರರ ಗುರುತಿನ ಸಂಖ್ಯೆ',
    lbl_constituency: 'ಕ್ಷೇತ್ರ',
    lbl_civic_status: 'ನಾಗರಿಕ ಸ್ಥಿತಿ',
    lbl_valid_thru: 'ಮಾನ್ಯತೆ',
    active_voter: 'ಸಕ್ರಿಯ ಮತದಾರ · ಶ್ರೇಣಿ 1 ಪ್ರತಿನಿಧಿ',
    btn_download_pass: '⬇️ ಡಿಜಿಟಲ್ ಪಾಸ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
    btn_verify_ledger: '🔍 ಲೆಡ್ಜರ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ',
    aadhaar_verified_title: 'ಆಧಾರ್ ದೃಢೀಕೃತ ನಾಗರಿಕ',
    btn_view_eaadhaar: '🪪 ಡಿಜಿಟಲ್ ಇ-ಆಧಾರ್ ವೀಕ್ಷಿಸಿ',
    btn_reverify_otp: '🔄 ಪುನಃ ದೃಢೀಕರಿಸಿ / OTP',
    market_title: 'ನಾಗರಿಕ ಮಾರುಕಟ್ಟೆ (Citizen Market)',
    market_desc: 'ವಾಹನಗಳು, ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್, ಬಾಡಿಗೆ ಮನೆಗಳು, ONDC ಕರಕುಶಲ ವಸ್ತುಗಳು ಮತ್ತು ಕೃಷಿ ಉತ್ಪನ್ನಗಳ ನೇರ ವ್ಯಾಪಾರ — ಶೂನ್ಯ ಕಮಿಷನ್.',
    btn_post_ad: '+ ಉಚಿತ ಜಾಹೀರಾತು ಪ್ರಕಟಿಸಿ',
    cat_all: 'ಎಲ್ಲಾ ವಸ್ತುಗಳು',
    cat_vehicles: '🚗 ವಾಹನಗಳು & ಕಾರುಗಳು',
    cat_electronics: '📱 ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ & ಲ್ಯಾಪ್‌ಟಾಪ್‌ಗಳು',
    cat_property: '🏡 ಮನೆ ಬಾಡಿಗೆ & ವಸತಿ',
    cat_ondc: '🧶 ONDC ಕೈಮಗ್ಗ ಕಲೆ',
    cat_needs: '📢 "ನನಗೆ ಇದು ಬೇಕು"',
    cat_kisan: '🌾 ರೈತ ಉತ್ಪನ್ನಗಳು',
    btn_pay_upi: '⚡ UPI ಮೂಲಕ ಪಾವತಿಸಿ',
    btn_chat: '💬 ಚಾಟ್ ಮಾಡಿ'
  },

  pa: {
    code: 'pa',
    name: 'ਪੰਜਾਬੀ',
    englishName: 'Punjabi',
    direction: 'ltr',
    motto: 'ਸੰਗੱਛਧ੍ਵੰ ਸੰਵਦਧ੍ਵੰ ਸੰ ਵੋ ਮਨਾਂਸਿ ਜਾਨਤਾਮ੍',
    mottoMeaning: 'ਇਕੱਠੇ ਚੱਲੋ, ਇਕੱਠੇ ਬੋਲੋ, ਸਾਂਝੇ ਮਨਾਂ ਨਾਲ ਸੱਚ ਨੂੰ ਜਾਣੋ (ਰਿਗਵੇਦ 10.191.2)',
    unityBannerSub: 'ਅੰਨਦਾਤਾ ਦੀ ਪ੍ਰਭੂਸੱਤਾ · ਹਿੰਦੂ-ਮੁਸਲਿਮ-ਸਿੱਖ-ਈਸਾਈ ਸਾਂਝ · 140 ਕਰੋੜ ਭਾਰਤੀਆਂ ਦਾ ਸਾਂਝਾ ਮੰਚ',
    nav_townsquare: 'ਮੰਚ',
    nav_townsquare_sub: 'ਟਾਊਨਸਕੁਏਅਰ',
    nav_chats: 'ਸੰਵਾਦ',
    nav_chats_sub: 'ਨਾਗਰਿਕ ਗੱਲਬਾਤ',
    nav_miniapps: 'ਸੇਵਾ',
    nav_miniapps_sub: 'ਮਿੰਨੀ-ਐਪਸ',
    nav_pass: 'ਪਛਾਣ',
    nav_pass_sub: 'ਨਾਗਰਿਕ ਪਾਸ',
    nav_explore: 'ਭਾਰਤ ਦਰਸ਼ਨ',
    nav_pillars: 'ਗਿਆਰਾਂ ਥੰਮ੍ਹ',
    nav_pay: 'ਭਾਰਤਪੇ (UPI)',
    nav_pay_sub: 'ਯੂਪੀਆਈ ਅਤੇ ਰੂਪੇ ਕਾਰਡ',
    nav_theme_dark: 'ਰਾਤ ਮੋਡ',
    nav_theme_light: 'ਦਿਨ ਮੋਡ',
    nav_analytics: 'ਵਿਸ਼ਲੇਸ਼ਣ ਕੇਂਦਰ',
    nav_website: 'ਪਾਰਟੀ ਵੈੱਬਸਾਈਟ',
    nav_post_btn: 'ਆਵਾਜ਼ ਸਾਂਝੀ ਕਰੋ',
    feed_for_you: 'ਤੁਹਾਡੇ ਲਈ (For you)',
    feed_following: 'ਫਾਲੋ ਕੀਤਾ',
    feed_debates: 'ਨੀਤੀ ਵਿਚਾਰ-ਵਟਾਂਦਰਾ 🏛️',
    feed_states: 'ਸੰਸਦ ਅਤੇ ਰਾਜ 🇮🇳',
    compose_placeholder: 'ਦੇਸ਼ ਨਿਰਮਾਣ, ਨੀਤੀ ਜਾਂ ਸੁਧਾਰਾਂ ਬਾਰੇ ਆਪਣੇ ਵਿਚਾਰ ਖੁੱਲ੍ਹ ਕੇ ਪ੍ਰਗਟ ਕਰੋ…',
    post_voice_btn: 'ਆਵਾਜ਼ ਪੋਸਟ ਕਰੋ',
    trends_title: 'ਭਾਰਤ ਵਿੱਚ ਰੁਝਾਨ (Trending)',
    show_more_trends: 'ਹੋਰ ਰੁਝਾਨ ਵੇਖੋ',
    who_to_follow: 'ਲੋਕ ਨੁਮਾਇੰਦੇ ਅਤੇ ਮੁੱਖ ਵਿਚਾਰਕ',
    citizen_pass_title: 'ਡਿਜੀਟਲ ਨਾਗਰਿਕ ਪਛਾਣ-ਪੱਤਰ',
    citizen_pass_desc: 'ਵੋਟਿੰਗ ਅਤੇ ਜਨਮਤ ਸੰਗ੍ਰਹਿ ਲਈ ਡੀਪੀਡੀਪੀ ਐਕਟ 2023 ਅਧੀਨ ਪ੍ਰਮਾਣਿਤ ਪਛਾਣ।',
    republic_title: 'ਭਾਰਤ ਗਣਰਾਜ (REPUBLIC OF BHARAT)',
    elector_cred: 'ਜਨਵਾਣੀ · ਨਾਗਰਿਕ ਵੋਟਰ ਪ੍ਰਮਾਣ ਪੱਤਰ',
    lbl_name: 'ਨਾਗਰਿਕ ਦਾ ਨਾਮ',
    lbl_elector_id: 'ਵੋਟਰ ਪਛਾਣ ਨੰਬਰ',
    lbl_constituency: 'ਚੋਣ ਹਲਕਾ',
    lbl_civic_status: 'ਨਾਗਰਿਕ ਦਰਜਾ',
    lbl_valid_thru: 'ਮਿਆਦ',
    active_voter: 'ਸਰਗਰਮ ਵੋਟਰ · ਦਰਜਾ 1 ਪ੍ਰਤੀਨਿਧੀ',
    btn_download_pass: '⬇️ ਡਿਜੀਟਲ ਪਾਸ ਡਾਊਨਲੋਡ ਕਰੋ',
    btn_verify_ledger: '🔍 ਲੈਜ਼ਰ ਤੇ ਤਸਦੀਕ ਕਰੋ',
    aadhaar_verified_title: 'ਆਧਾਰ ਤਸਦੀਕਸ਼ੁਦਾ ਨਾਗਰਿਕ',
    btn_view_eaadhaar: '🪪 ਡਿਜੀਟਲ ਈ-ਆਧਾਰ ਵੇਖੋ',
    btn_reverify_otp: '🔄 ਮੁੜ ਤਸਦੀਕ / OTP',
    market_title: 'ਨਾਗਰਿਕ ਬਾਜ਼ਾਰ (Citizen Market)',
    market_desc: 'ਗੱਡੀਆਂ, ਇਲੈਕਟ੍ਰਾਨਿਕਸ, ਮਕਾਨ ਕਿਰਾਏ, ONDC ਦਸਤਕਾਰੀ ਅਤੇ ਕਿਸਾਨੀ ਉਪਜਾਂ ਦੀ ਸਿੱਧੀ ਖ਼ਰੀਦ-ਵੇਚ — ਜ਼ੀਰੋ ਕਮਿਸ਼ਨ।',
    btn_post_ad: '+ ਮੁਫ਼ਤ ਇਸ਼ਤਿਹਾਰ ਦਿਓ',
    cat_all: 'ਸਾਰੀਆਂ ਵਸਤਾਂ',
    cat_vehicles: '🚗 ਵਾਹਨ ਅਤੇ ਕਾਰਾਂ',
    cat_electronics: '📱 ਇਲੈਕਟ੍ਰਾਨਿਕਸ ਤੇ ਲੈਪਟਾਪ',
    cat_property: '🏡 ਮਕਾਨ ਤੇ ਕਿਰਾਏ',
    cat_ondc: '🧶 ONDC ਦਸਤਕਾਰੀ',
    cat_needs: '📢 "ਮੈਨੂੰ ਇਹ ਚਾਹੀਦਾ ਹੈ"',
    cat_kisan: '🌾 ਕਿਸਾਨੀ ਉਪਜ',
    btn_pay_upi: '⚡ UPI ਰਾਹੀਂ ਭੁਗਤਾਨ ਕਰੋ',
    btn_chat: '💬 ਗੱਲਬਾਤ ਕਰੋ'
  }
};

class BhashaEngine {
  constructor() {
    this.currentLang = localStorage.getItem('adhunik_bhasha') || 'hi';
    if (!BHASHA_CATALOG[this.currentLang]) {
      this.currentLang = 'hi';
    }
  }

  getLang() {
    return this.currentLang;
  }

  setLang(code) {
    if (!BHASHA_CATALOG[code]) return;
    this.currentLang = code;
    localStorage.setItem('adhunik_bhasha', code);
    document.documentElement.lang = code;
    document.documentElement.dir = BHASHA_CATALOG[code].direction || 'ltr';

    this.applyAllTranslations();
    this.updateActivePills();

    window.dispatchEvent(new CustomEvent('bhashaChange', { detail: { lang: code } }));
  }

  t(key) {
    const dict = BHASHA_CATALOG[this.currentLang] || BHASHA_CATALOG['hi'];
    return dict[key] || BHASHA_CATALOG['en'][key] || key;
  }

  applyAllTranslations() {
    const dict = BHASHA_CATALOG[this.currentLang] || BHASHA_CATALOG['hi'];

    // 1. Navigation items
    const navTownsquare = document.querySelector('[data-app-mode="townsquare"] .nav-label');
    if (navTownsquare) navTownsquare.innerHTML = `${dict.nav_townsquare} <small class="nav-label-sub">${dict.nav_townsquare_sub}</small>`;

    const navChats = document.querySelector('[data-app-mode="samvaad"] .nav-label');
    if (navChats) navChats.innerHTML = `${dict.nav_chats} <small class="nav-label-sub">${dict.nav_chats_sub}</small>`;

    const navMiniapps = document.querySelector('[data-app-mode="miniapps"] .nav-label');
    if (navMiniapps) navMiniapps.innerHTML = `${dict.nav_miniapps} <small class="nav-label-sub">${dict.nav_miniapps_sub}</small>`;

    const navPass = document.querySelector('[data-app-mode="citizenpass"] .nav-label');
    if (navPass) navPass.innerHTML = `${dict.nav_pass} <small class="nav-label-sub">${dict.nav_pass_sub}</small>`;

    const navPay = document.querySelector('[data-app-mode="bharatpay"] .nav-label');
    if (navPay) navPay.innerHTML = `${dict.nav_pay} <small class="nav-label-sub">${dict.nav_pay_sub}</small>`;

    const navExplore = document.querySelector('[data-action="explore"] .nav-label');
    if (navExplore) navExplore.textContent = dict.nav_explore;

    const navPillars = document.querySelector('[data-action="pillars-filter"] .nav-label');
    if (navPillars) navPillars.textContent = dict.nav_pillars;

    const navPostBtn = document.querySelector('#open-compose-modal-btn span');
    if (navPostBtn) navPostBtn.textContent = dict.nav_post_btn;

    // 2. Center Header Mode Tabs
    const tabTownsquare = document.querySelector('.mode-tab-btn[data-target-mode="townsquare"] .mode-text');
    if (tabTownsquare) {
      tabTownsquare.querySelector('.primary').textContent = dict.nav_townsquare;
      tabTownsquare.querySelector('.secondary').textContent = dict.nav_townsquare_sub;
    }
    const tabChats = document.querySelector('.mode-tab-btn[data-target-mode="samvaad"] .mode-text');
    if (tabChats) {
      tabChats.querySelector('.primary').textContent = dict.nav_chats;
      tabChats.querySelector('.secondary').textContent = dict.nav_chats_sub;
    }
    const tabMiniapps = document.querySelector('.mode-tab-btn[data-target-mode="miniapps"] .mode-text');
    if (tabMiniapps) {
      tabMiniapps.querySelector('.primary').textContent = dict.nav_miniapps;
      tabMiniapps.querySelector('.secondary').textContent = dict.nav_miniapps_sub;
    }
    const tabPass = document.querySelector('.mode-tab-btn[data-target-mode="citizenpass"] .mode-text');
    if (tabPass) {
      tabPass.querySelector('.primary').textContent = dict.nav_pass;
      tabPass.querySelector('.secondary').textContent = dict.nav_pass_sub;
    }

    // 3. Subtabs for feed
    const subForYou = document.querySelector('[data-feed-tab="for_you"] span');
    if (subForYou) subForYou.textContent = dict.feed_for_you;
    const subFollowing = document.querySelector('[data-feed-tab="following"] span');
    if (subFollowing) subFollowing.textContent = dict.feed_following;
    const subDebates = document.querySelector('[data-feed-tab="debates"] span');
    if (subDebates) subDebates.textContent = dict.feed_debates;
    const subStates = document.querySelector('[data-feed-tab="states"] span');
    if (subStates) subStates.textContent = dict.feed_states;

    // 4. Compose box
    const composeInput = document.querySelector('#compose-textarea');
    if (composeInput) composeInput.placeholder = dict.compose_placeholder;
    const composePostBtn = document.querySelector('#submit-post-btn');
    if (composePostBtn) composePostBtn.textContent = dict.post_voice_btn;

    // 5. Trends & Sidebar
    const trendsTitle = document.querySelector('#widget-trends h2');
    if (trendsTitle) trendsTitle.textContent = dict.trends_title;
    const showMoreTrends = document.querySelector('#show-more-trends');
    if (showMoreTrends) showMoreTrends.textContent = dict.show_more_trends;

    // 6. Citizen Pass
    const passTitle = document.querySelector('.pass-intro-header h2');
    if (passTitle) passTitle.textContent = dict.citizen_pass_title;
    const passDesc = document.querySelector('.pass-intro-header p');
    if (passDesc) passDesc.textContent = dict.citizen_pass_desc;
    const republicTitle = document.querySelector('.pass-republic-text');
    if (republicTitle) republicTitle.textContent = dict.republic_title;
    const credTitle = document.querySelector('.pass-party-text');
    if (credTitle) credTitle.textContent = dict.elector_cred;

    const downloadPassBtn = document.querySelector('#download-pass-btn span');
    if (downloadPassBtn) downloadPassBtn.textContent = dict.btn_download_pass;
    const verifyLedgerBtn = document.querySelector('#verify-ledger-btn span');
    if (verifyLedgerBtn) verifyLedgerBtn.textContent = dict.btn_verify_ledger;

    const aadhaarStatusTitle = document.querySelector('.aadhaar-status-title');
    if (aadhaarStatusTitle) aadhaarStatusTitle.textContent = dict.aadhaar_verified_title;
    const viewEaadhaarBtn = document.querySelector('#view-eaadhaar-btn span');
    if (viewEaadhaarBtn) viewEaadhaarBtn.textContent = dict.btn_view_eaadhaar;
    const reverifyBtn = document.querySelector('#open-aadhaar-otp-btn span');
    if (reverifyBtn) reverifyBtn.textContent = dict.btn_reverify_otp;

    // 7. Marketplace & Seva
    const marketHeroTitle = document.querySelector('.market-hero h2');
    if (marketHeroTitle) marketHeroTitle.textContent = `🛒 ${dict.market_title}`;
    const marketHeroDesc = document.querySelector('.market-hero p');
    if (marketHeroDesc) marketHeroDesc.textContent = dict.market_desc;
    const openPostAdBtn = document.querySelector('#open-post-ad-btn span');
    if (openPostAdBtn) openPostAdBtn.textContent = dict.btn_post_ad;

    // Category pills
    const pillAll = document.querySelector('.market-cat-pill[data-cat="all"]');
    if (pillAll) pillAll.textContent = dict.cat_all;
    const pillVehicles = document.querySelector('.market-cat-pill[data-cat="vehicles"]');
    if (pillVehicles) pillVehicles.textContent = dict.cat_vehicles;
    const pillElectronics = document.querySelector('.market-cat-pill[data-cat="electronics"]');
    if (pillElectronics) pillElectronics.textContent = dict.cat_electronics;
    const pillProperty = document.querySelector('.market-cat-pill[data-cat="property"]');
    if (pillProperty) pillProperty.textContent = dict.cat_property;
    const pillOndc = document.querySelector('.market-cat-pill[data-cat="ondc"]');
    if (pillOndc) pillOndc.textContent = dict.cat_ondc;
    const pillNeeds = document.querySelector('.market-cat-pill[data-cat="needs"]');
    if (pillNeeds) pillNeeds.textContent = dict.cat_needs;
    const pillKisan = document.querySelector('.market-cat-pill[data-cat="kisan"]');
    if (pillKisan) pillKisan.textContent = dict.cat_kisan;

    // 8. Unity Banner Motto & Meaning (Townsquare)
    const mottoText = document.querySelector('#unity-banner-motto');
    if (mottoText) mottoText.textContent = dict.motto;
    const mottoSub = document.querySelector('#unity-banner-meaning');
    if (mottoSub) mottoSub.textContent = dict.mottoMeaning;
    const mottoBottom = document.querySelector('#unity-banner-bottom');
    if (mottoBottom) mottoBottom.textContent = dict.unityBannerSub;

    // 9. Website Index Sovereign Crest Showcase
    const showcaseShloka = document.querySelector('.showcase-shloka');
    if (showcaseShloka) showcaseShloka.textContent = dict.motto;
    const showcaseMeaning = document.querySelector('.showcase-meaning');
    if (showcaseMeaning) showcaseMeaning.textContent = dict.mottoMeaning;
    const showcaseDesc = document.querySelector('.showcase-desc');
    if (showcaseDesc) showcaseDesc.textContent = dict.unityBannerSub;
  }

  updateActivePills() {
    document.querySelectorAll('.bhasha-pill').forEach(pill => {
      if (pill.getAttribute('data-lang') === this.currentLang) {
        pill.classList.add('active');
      } else {
        pill.classList.remove('active');
      }
    });
  }

  initUI() {
    this.updateActivePills();
    this.applyAllTranslations();

    document.querySelectorAll('.bhasha-pill').forEach(pill => {
      pill.addEventListener('click', (e) => {
        const lang = pill.getAttribute('data-lang');
        this.setLang(lang);
      });
    });
  }
}

window.bhashaEngine = new BhashaEngine();
document.addEventListener('DOMContentLoaded', () => {
  window.bhashaEngine.initUI();
});
