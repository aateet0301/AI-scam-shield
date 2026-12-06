import type { AppLanguage, QuizQuestion, ScamEducationTopic } from "../types/scam";

export const SCAM_EDUCATION_TOPICS: ScamEducationTopic[] = [
  {
    id: "phishing",
    title: "Phishing Scams",
    category: "Credential Theft",
    summary: "Deceptive emails or texts disguised as trusted banks, delivery firms, or cloud providers.",
    whatItIs:
      "Phishing uses fake messages and lookalike login pages to trick people into typing passwords, PINs, or card numbers directly into an attacker's form.",
    howItWorks: [
      "Attackers send urgent notices claiming suspicious activity, failed deliveries, or expired accounts.",
      "The message links to a lookalike domain (for example, paypa1-verify.xyz instead of paypal.com).",
      "Once entered, credentials are immediately harvested to take over the real account.",
    ],
    warningSigns: [
      "Sender email uses a free webmail address or slight spelling changes.",
      "Artificial urgency demanding action within a few hours.",
      "Links that do not match the organization's official domain.",
    ],
    example:
      "\"Your bank portal will be locked in 2 hours. Sign in at http://hdfc-secure-login.top to prevent suspension.\"",
    howToStaySafe: [
      "Never click login links inside unexpected messages; open the official app or type the known URL yourself.",
      "Enable app-based two-factor authentication or passkeys.",
    ],
  },
  {
    id: "upi-scams",
    title: "UPI Payment Scams",
    category: "Payment Fraud",
    summary: "Tricks exploiting collect requests or fake refund workflows on instant payment apps.",
    whatItIs:
      "Scammers manipulate victims on UPI apps into approving outgoing 'Collect' requests under the false belief that they are receiving money.",
    howItWorks: [
      "A buyer or fake customer agent claims they are sending you a payment or refund.",
      "Instead of sending funds, they trigger a 'Request Money' prompt in your UPI app.",
      "Entering your UPI PIN authorizes money to leave your account, not enter it.",
    ],
    warningSigns: [
      "Someone insists you enter your UPI PIN to receive a refund, prize, or marketplace payment.",
      "Screen shows 'Pay' or 'Request from' rather than a passive credit notification.",
    ],
    example:
      "\"I have sent ₹5,000 for your used laptop on OLX. Open your UPI app and enter your PIN to accept the money.\"",
    howToStaySafe: [
      "Remember the golden rule: you NEVER need to enter a UPI PIN to receive money.",
      "Decline unexpected collect requests immediately.",
    ],
  },
  {
    id: "qr-scams",
    title: "QR Code Scams",
    category: "Payment Fraud",
    summary: "Malicious QR codes disguised as refund vouchers, cashback claims, or verification steps.",
    whatItIs:
      "QR codes encode payment instructions or phishing URLs. Scammers send QR images via chat claiming scanning them will deposit money.",
    howItWorks: [
      "Fraudsters send a QR image over WhatsApp or Telegram.",
      "They instruct the victim to scan it in a payment app and enter their PIN.",
      "Scanning a payment QR always initiates an outgoing debit.",
    ],
    warningSigns: [
      "Anyone sending a QR code and promising you will receive cashback or a refund by scanning it.",
      "QR codes posted on tampered parking meters or flyers with sticker overlays.",
    ],
    example:
      "\"Scan this ₹2,400 cashback QR code in PhonePe and enter your PIN to credit the reward.\"",
    howToStaySafe: [
      "Only scan payment QR codes when you intend to pay a verified merchant.",
      "Inspect QR stickers physically and use URL previews before opening web QR links.",
    ],
  },
  {
    id: "fake-jobs",
    title: "Fake Job & Internship Scams",
    category: "Advance-Fee Fraud",
    summary: "Bogus remote jobs or paid tasks demanding upfront deposits or identity documents.",
    whatItIs:
      "Fraudsters impersonate recruiters offering high pay for minimal work, then extract registration fees, laptop deposits, or task top-ups.",
    howItWorks: [
      "Victims receive unsolicited WhatsApp/Telegram messages promising high daily income.",
      "After small initial payouts to build trust, 'prepaid tasks' or 'verification fees' are demanded.",
      "Once larger sums are transferred, the recruiter disappears.",
    ],
    warningSigns: [
      "Unrealistic daily pay for liking videos or basic data entry with zero interview.",
      "Requests for registration, training, or background-check fees.",
    ],
    example:
      "\"Earn ₹5,000/day liking YouTube videos. Pay ₹1,500 refundable portal fee to unlock VIP tasks.\"",
    howToStaySafe: [
      "Legitimate employers never ask candidates to pay fees to get hired.",
      "Verify openings directly on the company's official careers page.",
    ],
  },
  {
    id: "investment-scams",
    title: "Investment & Crypto Scams",
    category: "Financial Fraud",
    summary: "High-yield trading groups promising guaranteed daily profits or secret algorithms.",
    whatItIs:
      "Scammers lure victims into fake trading dashboards or Telegram signal groups showing fabricated profits before blocking withdrawals.",
    howItWorks: [
      "Ads or direct messages promote guaranteed returns or celebrity-endorsed crypto schemes.",
      "Fake dashboards display growing balances to encourage larger deposits.",
      "When the victim tries to withdraw, endless 'tax' or 'unlock' fees are demanded.",
    ],
    warningSigns: [
      "Promises of guaranteed, risk-free, or doubled returns in days.",
      "Pressure to deposit via USDT, gift cards, or personal bank accounts.",
    ],
    example:
      "\"Guaranteed 15% daily ROI on our AI trading bot. Deposit 300 USDT today to lock your spot.\"",
    howToStaySafe: [
      "Verify brokers and investment advisors with official financial regulators (e.g., SEBI, SEC).",
      "Walk away from anyone promising guaranteed returns.",
    ],
  },
  {
    id: "lottery-scams",
    title: "Lottery & Prize Scams",
    category: "Advance-Fee Fraud",
    summary: "Surprise notifications claiming you won a draw, car, or unclaimed government grant.",
    whatItIs:
      "Attackers fabricate sweepstakes winnings and demand upfront customs duties, GST, or processing fees to release a nonexistent prize.",
    howItWorks: [
      "You receive a celebratory message for a contest you never entered.",
      "A 'claims officer' asks for identity documents and an upfront clearance charge.",
      "New fees keep appearing until the victim stops paying.",
    ],
    warningSigns: [
      "Winning a lottery or draw you never purchased a ticket for.",
      "Being asked to pay money to claim free winnings.",
    ],
    example:
      "\"Congratulations! Your mobile number won ₹25 Lakh in our anniversary draw. Pay ₹4,999 processing tax to claim.\"",
    howToStaySafe: [
      "Real lotteries never require winners to pay upfront fees via transfer or gift cards.",
      "Ignore and block unsolicited prize announcements.",
    ],
  },
  {
    id: "otp-scams",
    title: "OTP Hijacking Scams",
    category: "Account Takeover",
    summary: "Social engineering tricks designed to steal one-time verification codes.",
    whatItIs:
      "Attackers trigger a bank transfer, password reset, or messaging login on your account and persuade you to read back the OTP.",
    howItWorks: [
      "A caller poses as a courier, bank agent, or acquaintance who 'accidentally' sent a code to your phone.",
      "They ask you to forward the 6-digit OTP to cancel a charge or confirm a delivery.",
      "That OTP actually authorizes their login or payment on your account.",
    ],
    warningSigns: [
      "Anyone asking you to read back an SMS verification code.",
      "Pretexts like 'cancel order', 'delivery verification', or 'KYC update'.",
    ],
    example:
      "\"I'm calling from your bank's fraud desk. Read the 6-digit OTP you just received so we can block a ₹20,000 charge.\"",
    howToStaySafe: [
      "Never share an OTP with anyone—not even someone claiming to be bank staff or police.",
      "Read the full SMS text carefully; it states what the OTP authorizes.",
    ],
  },
  {
    id: "fake-support",
    title: "Fake Customer Support",
    category: "Tech Support Fraud",
    summary: "Bogus helpline numbers planted in search results or social media replies.",
    whatItIs:
      "Scammers buy search ads or reply to public complaints on social media, posing as airline, bank, or e-commerce support agents.",
    howItWorks: [
      "A victim searches Google or posts on X/Instagram seeking help with a failed refund.",
      "A fake agent responds with a WhatsApp number and asks them to install AnyDesk or TeamViewer.",
      "Once remote screen access is granted, the attacker captures banking PINs and drains funds.",
    ],
    warningSigns: [
      "Support agents operating over personal mobile numbers or WhatsApp.",
      "Requests to install remote screen-sharing apps (AnyDesk, TeamViewer, QuickSupport).",
    ],
    example:
      "\"Sir, download AnyDesk and share the 9-digit code so our refund team can verify your ticket.\"",
    howToStaySafe: [
      "Only look up customer care numbers inside the official app or on the verified company website.",
      "Never install remote-access software for a support caller.",
    ],
  },
  {
    id: "identity-theft",
    title: "Identity Theft & KYC Harvesting",
    category: "Data Compromise",
    summary: "Collecting Aadhaar, PAN, passport, or selfie videos to open fraudulent accounts.",
    whatItIs:
      "Criminals collect government IDs and bank details through fake loan apps, rental listings, or verification links to take out loans in your name.",
    howItWorks: [
      "A fake loan or KYC portal asks for clear photos of your ID cards, bank statements, and live selfie.",
      "Those documents are reused to open mule bank accounts or instant credit lines.",
    ],
    warningSigns: [
      "Unverified websites or chat contacts asking for full ID photos and bank passbooks.",
      "Instant loan apps asking for contacts, gallery, and SMS permissions.",
    ],
    example:
      "\"Upload front/back of your Aadhaar & PAN on this Google Form within 1 hour to keep your SIM card active.\"",
    howToStaySafe: [
      "Use masked IDs where permitted and avoid uploading sensitive documents to unverified forms.",
      "Check your credit report periodically for unfamiliar inquiries.",
    ],
  },
  {
    id: "social-engineering",
    title: "Social Engineering & Digital Arrest",
    category: "Psychological Coercion",
    summary: "High-pressure intimidation tactics impersonating police, customs, or executives.",
    whatItIs:
      "Instead of hacking software, attackers manipulate human fear, authority, or empathy—including fake 'digital arrest' video calls.",
    howItWorks: [
      "Callers claim a parcel in your name contained illegal goods or your bank account is linked to money laundering.",
      "They keep victims isolated on a video call and demand 'escrow verification' transfers.",
    ],
    warningSigns: [
      "Claims of 'digital arrest' over Skype/WhatsApp video calls.",
      "Orders to stay on the line secretly and transfer money to clear your name.",
    ],
    example:
      "\"This is Customs & Cyber Crime. Your Aadhaar is linked to a seized parcel. Stay on video and transfer ₹75,000 to verify innocence.\"",
    howToStaySafe: [
      "Law enforcement never conducts arrests over video calls or demands money to settle cases.",
      "Hang up immediately and contact local police or cybercrime helplines directly.",
    ],
  },
  {
    id: "shopping-scams",
    title: "Fake Shopping Websites",
    category: "E-Commerce Fraud",
    summary: "Clone storefronts advertising luxury electronics or apparel at 80–90% off.",
    whatItIs:
      "Fraudulent e-commerce sites run slick social media ads offering steep discounts, take prepaid payments, and ship empty boxes—or nothing at all.",
    howItWorks: [
      "Ad leads to a newly created store with a generic domain (.shop, .xyz, .online).",
      "Checkout disables cash-on-delivery or steals raw card numbers without 3D Secure.",
    ],
    warningSigns: [
      "Unbelievable discounts (e.g. flagship phones for 75% off).",
      "Copied privacy policies, missing physical address, and no verified customer support.",
    ],
    example:
      "\"Flash Sale: Noise-canceling headphones 85% OFF today only! Prepaid UPI only—no COD.\"",
    howToStaySafe: [
      "Inspect the URL domain age/spelling and stick to established marketplaces.",
      "Use virtual credit cards with low limits when testing unfamiliar merchants.",
    ],
  },
  {
    id: "impersonation",
    title: "Friend, Boss & Celebrity Impersonation",
    category: "Identity Spoofing",
    summary: "Messages pretending to be a relative, CEO, or manager needing urgent money.",
    whatItIs:
      "Attackers copy a person's profile photo on WhatsApp or create a lookalike email to ask colleagues or family for urgent gift cards or transfers.",
    howItWorks: [
      "You get a message from a 'new number' saying their phone broke or they are stuck in a meeting.",
      "They urgently ask you to pay a vendor or buy digital gift cards right away.",
    ],
    warningSigns: [
      "A familiar name messaging from an unknown number with an urgent financial favor.",
      "Refusal to speak on a voice call ('I am in a noisy meeting, just send it now').",
    ],
    example:
      "\"Hey, I'm in a client meeting and my UPI isn't working. Please send ₹18,000 to this vendor urgently—I'll reimburse tonight.\"",
    howToStaySafe: [
      "Always call the person back on their previously saved phone number before sending any money.",
      "Ask a personal verification question only the real person would know.",
    ],
  },
];

const SCAM_EDUCATION_TOPICS_HI: ScamEducationTopic[] = [
  {
    id: "phishing",
    title: "फ़िशिंग स्कैम (Phishing)",
    category: "पासवर्ड और डेटा चोरी",
    summary: "भरोसेमंद बैंक, कूरियर कंपनी या क्लाउड सेवा का रूप धरकर भेजे गए नकली ईमेल या SMS।",
    whatItIs:
      "फ़िशिंग में नकली संदेश और हुबहू दिखने वाले लॉगिन पेज इस्तेमाल किए जाते हैं ताकि लोग अपना पासवर्ड, PIN या कार्ड नंबर सीधे हमलावर के फॉर्म में भर दें।",
    howItWorks: [
      "हमलावर संदिग्ध गतिविधि, डिलीवरी फेल होने या खाता बंद होने की जल्दबाजी वाली चेतावनी भेजते हैं।",
      "संदेश में नकली डोमेन का लिंक होता है (जैसे paypal.com की जगह paypa1-verify.xyz)।",
      "जानकारी भरते ही हमलावर आपके असली खाते पर कब्जा कर लेते हैं।",
    ],
    warningSigns: [
      "प्रेषक का ईमेल मुफ्त वेबमेल पते (@gmail.com) का हो या स्पेलिंग में हल्का अंतर हो।",
      "कुछ ही घंटों में कार्रवाई करने का कृत्रिम दबाव डाला जा रहा हो।",
      "लिंक संगठन की आधिकारिक वेबसाइट से मेल न खाता हो।",
    ],
    example:
      "\"आपका बैंक पोर्टल 2 घंटे में लॉक हो जाएगा। निलंबन रोकने के लिए http://hdfc-secure-login.top पर साइन इन करें।\"",
    howToStaySafe: [
      "अनपेक्षित संदेशों में आए लॉगिन लिंक पर कभी क्लिक न करें; हमेशा आधिकारिक ऐप खोलें या सही URL स्वयं टाइप करें।",
      "ऐप-आधारित दो-चरणीय सत्यापन (2FA) या पासकी चालू रखें।",
    ],
  },
  {
    id: "upi-scams",
    title: "UPI भुगतान स्कैम",
    category: "भुगतान धोखाधड़ी",
    summary: "पैसे मिलने का झांसा देकर UPI 'कलेक्ट' अनुरोध स्वीकार करवाने की चालें।",
    whatItIs:
      "स्कैमर लोगों को यह विश्वास दिलाकर UPI ऐप में पैसे भेजने वाले 'Collect/Request Money' अनुरोध पर PIN डलवा देते हैं कि उन्हें पैसे मिलने वाले हैं।",
    howItWorks: [
      "कोई खरीदार या नकली कस्टमर एजेंट दावा करता है कि वह आपको पेमेंट या रिफंड भेज रहा है।",
      "पैसे भेजने के बजाय वह आपके UPI ऐप में 'Request Money' का अनुरोध भेजता है।",
      "UPI PIN डालने से पैसे खाते में आते नहीं हैं, बल्कि आपके खाते से कट जाते हैं।",
    ],
    warningSigns: [
      "कोई रिफंड, इनाम या सामान के पैसे पाने के लिए आपसे UPI PIN डालने को कहे।",
      "स्क्रीन पर पैसे जमा होने के बजाय 'Pay' या 'Request from' दिखाई दे।",
    ],
    example:
      "\"मैंने OLX पर आपके लैपटॉप के ₹5,000 भेज दिए हैं। पैसे स्वीकार करने के लिए अपना UPI ऐप खोलें और PIN डालें।\"",
    howToStaySafe: [
      "सुनहरा नियम याद रखें: पैसे प्राप्त करने के लिए आपको कभी भी UPI PIN डालने की आवश्यकता नहीं होती।",
      "अनजान कलेक्ट अनुरोधों को तुरंत अस्वीकार (Decline) करें।",
    ],
  },
  {
    id: "qr-scams",
    title: "QR कोड स्कैम",
    category: "भुगतान धोखाधड़ी",
    summary: "रिफंड वाउचर, कैशबैक या सत्यापन के नाम पर भेजे गए खतरनाक QR कोड।",
    whatItIs:
      "QR कोड में भुगतान के निर्देश या फ़िशिंग लिंक छिपे होते हैं। स्कैमर चैट पर QR इमेज भेजकर दावा करते हैं कि इसे स्कैन करने से खाते में पैसे आएंगे।",
    howItWorks: [
      "धोखेबाज व्हाट्सएप या टेलीग्राम पर एक QR इमेज भेजते हैं।",
      "वे पीड़ित को पेमेंट ऐप में इसे स्कैन करके PIN डालने के लिए कहते हैं।",
      "भुगतान QR को स्कैन करने से हमेशा आपके खाते से पैसे कटते हैं।",
    ],
    warningSigns: [
      "कोई व्यक्ति QR कोड भेजकर कहे कि इसे स्कैन करने पर आपको कैशबैक या रिफंड मिलेगा।",
      "पार्किंग या दुकानों के QR कोड के ऊपर चिपकाया गया संदिग्ध स्टिकर।",
    ],
    example:
      "\"PhonePe में यह ₹2,400 का कैशबैक QR कोड स्कैन करें और इनाम पाने के लिए PIN डालें।\"",
    howToStaySafe: [
      "भुगतान QR कोड केवल तभी स्कैन करें जब आप स्वयं किसी सत्यापित दुकानदार को पैसे दे रहे हों।",
      "वेब QR लिंक खोलने से पहले हमेशा उसका URL पूर्वावलोकन (preview) जांचें।",
    ],
  },
  {
    id: "fake-jobs",
    title: "फर्जी नौकरी और इंटर्नशिप स्कैम",
    category: "अग्रिम-शुल्क धोखाधड़ी",
    summary: "बिना इंटरव्यू घर बैठे भारी कमाई का लालच देकर रजिस्ट्रेशन शुल्क या टास्क डिपॉजिट मांगना।",
    whatItIs:
      "धोखेबाज रिक्रूटर बनकर कम काम के लिए ज्यादा वेतन का वादा करते हैं और फिर रजिस्ट्रेशन फीस, लैपटॉप सिक्योरिटी या प्रीपेड टास्क के नाम पर पैसे ठगते हैं।",
    howItWorks: [
      "व्हाट्सएप/टेलीग्राम पर अनचाहे संदेश आते हैं जिनमें रोज़ाना हजारों रुपये कमाने का दावा होता है।",
      "भरोसा जीतने के लिए शुरू में छोटी रकम दी जाती है, फिर 'प्रीपेड टास्क' या 'वेरिफिकेशन फीस' मांगी जाती है।",
      "बड़ी रकम जमा होते ही कथित रिक्रूटर गायब हो जाता है।",
    ],
    warningSigns: [
      "वीडियो लाइक करने या आसान डेटा एंट्री के लिए बिना इंटरव्यू अवास्तविक दैनिक कमाई का वादा।",
      "रजिस्ट्रेशन, ट्रेनिंग या पोर्टल एक्टिवेशन के नाम पर पैसे मांगना।",
    ],
    example:
      "\"YouTube वीडियो लाइक करके रोज़ ₹5,000 कमाएं। VIP टास्क अनलॉक करने के लिए ₹1,500 रिफंडेबल पोर्टल शुल्क भरें।\"",
    howToStaySafe: [
      "वैध कंपनियां नौकरी देने के लिए कभी भी उम्मीदवारों से शुल्क नहीं मांगतीं।",
      "किसी भी नौकरी की पुष्टि सीधे कंपनी की आधिकारिक करियर वेबसाइट पर करें।",
    ],
  },
  {
    id: "investment-scams",
    title: "निवेश और क्रिप्टो स्कैम",
    category: "वित्तीय धोखाधड़ी",
    summary: "गारंटीड दैनिक मुनाफे या गुप्त ट्रेडिंग बॉट का दावा करने वाले नकली ग्रुप।",
    whatItIs:
      "स्कैमर लोगों को नकली ट्रेडिंग डैशबोर्ड या टेलीग्राम ग्रुप में फंसाते हैं जहाँ स्क्रीन पर नकली मुनाफा दिखता है, लेकिन पैसे निकालते समय खाता ब्लॉक कर दिया जाता है।",
    howItWorks: [
      "विज्ञापन या डायरेक्ट मैसेज में कम समय में पैसे दोगुने होने या गारंटीड रिटर्न का प्रचार किया जाता है।",
      "नकली डैशबोर्ड पर बढ़ता हुआ बैलेंस दिखाकर बड़ा निवेश करवाया जाता है।",
      "पैसे निकालने (withdraw) की कोशिश करने पर बार-बार 'टैक्स' या 'अनलॉक फीस' मांगी जाती है।",
    ],
    warningSigns: [
      "कुछ ही दिनों में गारंटीड, जोखिम-मुक्त या दोगुने मुनाफे का वादा।",
      "USDT, गिफ्ट कार्ड या किसी व्यक्ति के निजी बैंक खाते में पैसे भेजने का दबाव।",
    ],
    example:
      "\"हमारे AI ट्रेडिंग बॉट पर रोज़ 15% गारंटीड रिटर्न! आज ही 300 USDT जमा करके अपनी जगह पक्की करें।\"",
    howToStaySafe: [
      "किसी भी ब्रोकर या सलाहकार की पंजीकरण स्थिति आधिकारिक नियामकों (जैसे SEBI) पर जांचें।",
      "गारंटीड रिटर्न का वादा करने वाली किसी भी योजना से तुरंत दूर रहें।",
    ],
  },
  {
    id: "lottery-scams",
    title: "लॉटरी और इनाम स्कैम",
    category: "अग्रिम-शुल्क धोखाधड़ी",
    summary: "अचानक भारी लॉटरी, कार या सरकारी अनुदान जीतने का दावा करने वाले संदेश।",
    whatItIs:
      "हमलावर नकली इनाम की घोषणा करते हैं और उस काल्पनिक इनाम को जारी करने के नाम पर कस्टम ड्यूटी, GST या प्रोसेसिंग फीस मांगते हैं।",
    howItWorks: [
      "आपको ऐसी प्रतियोगिता जीतने की बधाई मिलती है जिसमें आपने कभी भाग ही नहीं लिया।",
      "एक नकली 'क्लेम ऑफिसर' पहचान पत्र और अग्रिम प्रोसेसिंग शुल्क मांगता है।",
      "जब तक पीड़ित पैसे भेजता रहता है, नए-नए शुल्क मांगे जाते रहते हैं।",
    ],
    warningSigns: [
      "ऐसी लॉटरी जीतना जिसका टिकट आपने कभी खरीदा ही नहीं।",
      "मुफ्त इनाम पाने के लिए पहले पैसे जमा करने को कहा जाना।",
    ],
    example:
      "\"बधाई हो! आपके मोबाइल नंबर ने हमारे सालगिरह ड्रॉ में ₹25 लाख जीते हैं। दावा करने के लिए ₹4,999 प्रोसेसिंग टैक्स भरें।\"",
    howToStaySafe: [
      "असली लॉटरी या इनाम में विजेता से अग्रिम शुल्क या गिफ्ट कार्ड कभी नहीं मांगे जाते।",
      "अनचाहे इनाम संदेशों को अनदेखा करें और प्रेषक को ब्लॉक करें।",
    ],
  },
  {
    id: "otp-scams",
    title: "OTP हाइजैकिंग स्कैम",
    category: "खाता अपहरण",
    summary: "बातों में उलझाकर एक-बारगी सत्यापन कोड (OTP) चुराने की चालें।",
    whatItIs:
      "हमलावर आपके खाते में बैंक ट्रांसफर, पासवर्ड रीसेट या लॉगिन शुरू करते हैं और किसी बहाने से आपसे फोन पर आया OTP पूछ लेते हैं।",
    howItWorks: [
      "कॉल करने वाला कूरियर, बैंक एजेंट या परिचित बनकर कहता है कि 'गलती से' आपके फोन पर कोड आ गया है।",
      "वे ऑर्डर कैंसिल करने या डिलीवरी कन्फर्म करने के नाम पर 6 अंकों का OTP मांगते हैं।",
      "असल में वह OTP आपके खाते में उनके लॉगिन या भुगतान को मंजूरी देता है।",
    ],
    warningSigns: [
      "कोई भी व्यक्ति आपसे SMS में आया सत्यापन कोड बताने को कहे।",
      "'ऑर्डर कैंसिल करें', 'डिलीवरी वेरिफिकेशन' या 'KYC अपडेट' जैसे बहाने।",
    ],
    example:
      "\"मैं आपके बैंक के फ्रॉड डेस्क से बोल रहा हूँ। ₹20,000 का चार्ज रोकने के लिए अभी आया 6 अंकों का OTP बताएं।\"",
    howToStaySafe: [
      "किसी के भी साथ OTP साझा न करें—चाहे वह बैंक कर्मचारी या पुलिस होने का दावा क्यों न करे।",
      "OTP वाले SMS को पूरा ध्यान से पढ़ें; उसमें लिखा होता है कि कोड किस काम के लिए है।",
    ],
  },
  {
    id: "fake-support",
    title: "फर्जी कस्टमर सपोर्ट",
    category: "टेक सपोर्ट धोखाधड़ी",
    summary: "सर्च रिजल्ट या सोशल मीडिया कमेंट में डाले गए नकली हेल्पलाइन नंबर।",
    whatItIs:
      "स्कैमर गूगल सर्च में विज्ञापन चलाकर या X/इंस्टाग्राम पर शिकायत करने वाले लोगों को जवाब देकर खुद को एयरलाइन, बैंक या शॉपिंग ऐप का एजेंट बताते हैं।",
    howItWorks: [
      "पीड़ित रिफंड के लिए गूगल पर कस्टमर केयर नंबर खोजता है या सोशल मीडिया पर पोस्ट करता है।",
      "एक नकली एजेंट व्हाट्सएप नंबर देता है और AnyDesk या TeamViewer ऐप इंस्टॉल करने को कहता है।",
      "स्क्रीन एक्सेस मिलते ही हमलावर बैंकिंग PIN देखकर पैसे निकाल लेता है।",
    ],
    warningSigns: [
      "व्यक्तिगत मोबाइल नंबर या व्हाट्सएप से काम करने वाले कस्टमर सपोर्ट एजेंट।",
      "रिमोट स्क्रीन-शेयरिंग ऐप (AnyDesk, TeamViewer, QuickSupport) इंस्टॉल करने की मांग।",
    ],
    example:
      "\"सर, AnyDesk डाउनलोड करें और 9 अंकों का कोड बताएं ताकि हमारी रिफंड टीम आपका टिकट सत्यापित कर सके।\"",
    howToStaySafe: [
      "कस्टमर केयर नंबर हमेशा कंपनी के आधिकारिक ऐप या सत्यापित वेबसाइट के अंदर से ही लें।",
      "किसी भी सपोर्ट कॉलर के कहने पर रिमोट-एक्सेस सॉफ्टवेयर कभी इंस्टॉल न करें।",
    ],
  },
  {
    id: "identity-theft",
    title: "पहचान की चोरी और KYC संग्रहण",
    category: "डेटा उल्लंघन",
    summary: "फर्जी खाते या लोन खोलने के लिए आधार, पैन, पासपोर्ट या सेल्फी वीडियो इकट्ठा करना।",
    whatItIs:
      "अपराधी फर्जी लोन ऐप, किराये के विज्ञापन या KYC लिंक के जरिए सरकारी पहचान पत्र और बैंक विवरण जुटाकर आपके नाम पर धोखाधड़ी से लोन ले लेते हैं।",
    howItWorks: [
      "एक नकली लोन या KYC पोर्टल आपके पहचान पत्र की फोटो, बैंक स्टेटमेंट और लाइव सेल्फी मांगता है।",
      "इन दस्तावेजों का उपयोग म्यूल बैंक खाते या तुरंत क्रेडिट लाइन खोलने में किया जाता है।",
    ],
    warningSigns: [
      "असत्यापित वेबसाइटें या चैट संपर्क जो पूरे ID कार्ड की फोटो और बैंक पासबुक मांगें।",
      "ऐसे लोन ऐप जो कॉन्टैक्ट्स, गैलरी और SMS पढ़ने की अनुमति मांगें।",
    ],
    example:
      "\"अपना सिम कार्ड चालू रखने के लिए 1 घंटे के भीतर इस Google Form पर आधार और पैन के आगे-पीछे की फोटो अपलोड करें।\"",
    howToStaySafe: [
      "जहाँ संभव हो मास्क्ड (Masked) आधार का उपयोग करें और अनजान फॉर्म पर दस्तावेज अपलोड न करें।",
      "अपरिचित लोन पूछताछ के लिए समय-समय पर अपनी क्रेडिट रिपोर्ट जांचें।",
    ],
  },
  {
    id: "social-engineering",
    title: "सोशल इंजीनियरिंग और डिजिटल अरेस्ट",
    category: "मानसिक दबाव और भय",
    summary: "पुलिस, कस्टम या सीबीआई अधिकारी बनकर वीडियो कॉल पर डराना और पैसे ऐंठना।",
    whatItIs:
      "सॉफ्टवेयर हैक करने के बजाय हमलावर डर और कानून के रौब का इस्तेमाल करते हैं—जिसमें नकली 'डिजिटल अरेस्ट' वीडियो कॉल शामिल हैं।",
    howItWorks: [
      "कॉलर दावा करते हैं कि आपके नाम के पार्सल में अवैध सामान मिला है या आपका खाता मनी लॉन्ड्रिंग से जुड़ा है।",
      "वे पीड़ित को वीडियो कॉल पर अकेले बैठाए रखते हैं और 'वेरिफिकेशन' के नाम पर पैसे ट्रांसफर करवाते हैं।",
    ],
    warningSigns: [
      "Skype/व्हाट्सएप वीडियो कॉल पर 'डिजिटल अरेस्ट' किए जाने का दावा।",
      "परिवार से बात छिपाकर कॉल पर बने रहने और निर्दोष साबित होने के लिए पैसे भेजने का आदेश।",
    ],
    example:
      "\"मैं कस्टम और साइबर क्राइम से बोल रहा हूँ। आपका आधार जब्त पार्सल से जुड़ा है। वीडियो पर बने रहें और जांच के लिए ₹75,000 ट्रांसफर करें।\"",
    howToStaySafe: [
      "कानून प्रवर्तन एजेंसियां कभी भी वीडियो कॉल पर गिरफ्तारी नहीं करतीं और न ही केस निपटाने के लिए पैसे मांगती हैं।",
      "तुरंत कॉल काटें और स्थानीय पुलिस या राष्ट्रीय साइबर क्राइम हेल्पलाइन (1930) से सीधे संपर्क करें।",
    ],
  },
  {
    id: "shopping-scams",
    title: "फर्जी शॉपिंग वेबसाइटें",
    category: "ई-कॉमर्स धोखाधड़ी",
    summary: "महंगे इलेक्ट्रॉनिक्स या कपड़ों पर 80–90% छूट दिखाने वाले नकली ऑनलाइन स्टोर।",
    whatItIs:
      "धोखाधड़ी वाली शॉपिंग साइटें सोशल मीडिया पर आकर्षक विज्ञापन चलाकर भारी छूट देती हैं, एडवांस पेमेंट लेती हैं और या तो खाली डिब्बा भेजती हैं या कुछ नहीं भेजतीं।",
    howItWorks: [
      "विज्ञापन आपको .shop, .xyz या .online जैसे नए बने संदिग्ध डोमेन पर ले जाता है।",
      "चेकआउट पर कैश-ऑन-डिलीवरी (COD) बंद रहता है या बिना 3D Secure के कार्ड जानकारी चुराई जाती है।",
    ],
    warningSigns: [
      "अविश्वसनीय छूट (जैसे महंगा स्मार्टफोन 75% छूट पर)।",
      "कॉपी की गई नीतियां, कोई वास्तविक पता न होना और कोई सत्यापित कस्टमर सपोर्ट न होना।",
    ],
    example:
      "\"फ्लैश सेल: नॉइज़-कैंसलिंग हेडफ़ोन केवल आज 85% OFF पर! केवल प्रीपेड UPI—COD उपलब्ध नहीं।\"",
    howToStaySafe: [
      "URL डोमेन की स्पेलिंग जांचें और प्रतिष्ठित मार्केटप्लेस से ही खरीदारी करें।",
      "अनजान साइटों पर पेमेंट करते समय कम सीमा वाले वर्चुअल कार्ड या सुरक्षित गेटवे का उपयोग करें।",
    ],
  },
  {
    id: "impersonation",
    title: "मित्र, बॉस या परिचित बनकर धोखा",
    category: "पहचान की नकल",
    summary: "किसी रिश्तेदार, बॉस या सहकर्मी की फोटो लगाकर नए नंबर से तुरंत पैसे मांगना।",
    whatItIs:
      "हमलावर व्हाट्सएप पर किसी परिचित की प्रोफाइल फोटो कॉपी करके या मिलता-जुलता ईमेल बनाकर तुरंत ट्रांसफर या गिफ्ट कार्ड मांगते हैं।",
    howItWorks: [
      "आपको किसी 'नए नंबर' से संदेश आता है कि उनका फोन टूट गया है या वे मीटिंग में फंसे हैं।",
      "वे तुरंत किसी वेंडर को भुगतान करने या डिजिटल गिफ्ट कार्ड खरीदने का आग्रह करते हैं।",
    ],
    warningSigns: [
      "अनजान नंबर से किसी परिचित नाम के साथ पैसों की तत्काल मदद मांगना।",
      "वॉइस कॉल पर बात करने से बचना ('मैं शोर वाली मीटिंग में हूँ, बस अभी भेज दो')।",
    ],
    example:
      "\"अरे, मैं क्लाइंट मीटिंग में हूँ और मेरा UPI काम नहीं कर रहा। कृपया इस वेंडर को तुरंत ₹18,000 भेज दो—मैं रात तक लौटा दूंगा।\"",
    howToStaySafe: [
      "पैसे भेजने से पहले हमेशा उस व्यक्ति को उसके पहले से सहेजे हुए पुराने नंबर पर कॉल करके पुष्टि करें।",
      "कोई ऐसा निजी प्रश्न पूछें जिसका उत्तर केवल असली व्यक्ति ही जानता हो।",
    ],
  },
];

export const SCAM_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    question:
      "An online marketplace buyer sends you a QR code on WhatsApp and says: 'Scan this and enter your UPI PIN to receive your ₹4,000 payment.' What should you do?",
    options: [
      "Scan it quickly before the code expires.",
      "Refuse immediately — entering a UPI PIN or scanning a payment QR always sends money out.",
      "Enter a wrong PIN first to test if the buyer is genuine.",
    ],
    correctIndex: 1,
    explanation:
      "You never need to scan a payment QR code or enter your UPI PIN to receive money. Doing so authorizes a debit from your account.",
  },
  {
    id: "q2",
    question:
      "You receive an email from 'PayPal Security <paypal.alerts@gmail.com>' warning your account will close in 6 hours unless you open an attached .html file. Which red flag stands out first?",
    options: [
      "Official financial institutions do not send security alerts from @gmail.com or ask you to open .html login attachments.",
      "The email mentions a 6-hour deadline, which is too long for urgent alerts.",
      "PayPal only sends alerts on Mondays.",
    ],
    correctIndex: 0,
    explanation:
      "Free consumer webmail domains (@gmail.com) paired with urgent threats and .html attachments are classic credential-harvesting phishing signals.",
  },
  {
    id: "q3",
    question:
      "A customer care agent you found via a web search asks you to install AnyDesk so they can process your airline ticket refund. What is the safest response?",
    options: [
      "Install it temporarily and uninstall after the refund.",
      "Give them only the screen code, not your password.",
      "Hang up immediately — legitimate support never needs remote control of your phone or computer for a refund.",
    ],
    correctIndex: 2,
    explanation:
      "Remote-access apps like AnyDesk and TeamViewer let scammers view OTPs and manipulate banking apps directly on your device.",
  },
  {
    id: "q4",
    question:
      "Which URL is most likely a brand-impersonation phishing link?",
    options: [
      "https://www.hdfcbank.com/personal/ways-to-bank",
      "http://hdfc.kyc-verify-portal.xyz/login",
      "https://support.google.com/accounts",
    ],
    correctIndex: 1,
    explanation:
      "The second URL puts 'hdfc' as a subdomain on an unrelated '.xyz' domain ('kyc-verify-portal.xyz') over unencrypted HTTP.",
  },
  {
    id: "q5",
    question:
      "A recruiter offers ₹5,000/day for liking social media posts and asks for a ₹1,200 refundable registration deposit before onboarding. This is:",
    options: [
      "A standard corporate onboarding charge.",
      "An advance-fee fake job scam.",
      "Safe as long as they send an offer letter PDF.",
    ],
    correctIndex: 1,
    explanation:
      "Legitimate employers never ask applicants to pay upfront registration, training, or portal activation fees.",
  },
  {
    id: "q6",
    question:
      "A caller claiming to be from Customs & Cyber Crime keeps you on a WhatsApp video call and says you are under 'digital arrest' unless you transfer a verification deposit. What is true?",
    options: [
      "Indian and international law enforcement agencies do not conduct 'digital arrests' over video calls or demand money transfers to clear cases.",
      "You should pay half the deposit to stay safe.",
      "You must keep the call secret from family members.",
    ],
    correctIndex: 0,
    explanation:
      "'Digital arrest' is an extortion scam built on fear and isolation. Hang up and verify directly with official local police or national cybercrime helplines.",
  },
];

const SCAM_QUIZ_QUESTIONS_HI: QuizQuestion[] = [
  {
    id: "q1",
    question:
      "ऑनलाइन मार्केटप्लेस का एक खरीदार आपको व्हाट्सएप पर QR कोड भेजकर कहता है: 'अपने ₹4,000 पाने के लिए इसे स्कैन करें और UPI PIN डालें।' आपको क्या करना चाहिए?",
    options: [
      "कोड एक्सपायर होने से पहले जल्दी से स्कैन कर लें।",
      "तुरंत मना कर दें — UPI PIN डालना या भुगतान QR स्कैन करना हमेशा पैसे बाहर भेजता है।",
      "यह जांचने के लिए पहले गलत PIN डालें कि खरीदार असली है या नहीं।",
    ],
    correctIndex: 1,
    explanation:
      "पैसे प्राप्त करने के लिए आपको कभी भी भुगतान QR कोड स्कैन करने या UPI PIN डालने की आवश्यकता नहीं होती। ऐसा करने से आपके खाते से पैसे कट जाते हैं।",
  },
  {
    id: "q2",
    question:
      "आपको 'PayPal Security <paypal.alerts@gmail.com>' से एक ईमेल मिलता है जिसमें चेतावनी दी गई है कि यदि आपने संलग्न .html फ़ाइल नहीं खोली तो खाता 6 घंटे में बंद हो जाएगा। सबसे बड़ा खतरे का संकेत क्या है?",
    options: [
      "आधिकारिक वित्तीय संस्थान @gmail.com से सुरक्षा चेतावनी नहीं भेजते और न ही .html लॉगिन अटैचमेंट खोलने को कहते हैं।",
      "ईमेल में 6 घंटे की समय सीमा दी गई है, जो बहुत अधिक है।",
      "PayPal केवल सोमवार को ही अलर्ट भेजता है।",
    ],
    correctIndex: 0,
    explanation:
      "मुफ्त वेबमेल डोमेन (@gmail.com), जल्दबाजी की धमकी और .html अटैचमेंट पासवर्ड चुराने वाले फ़िशिंग ईमेल के स्पष्ट संकेत हैं।",
  },
  {
    id: "q3",
    question:
      "वेब सर्च से मिला एक कस्टमर केयर एजेंट आपकी एयरलाइन टिकट का रिफंड प्रोसेस करने के लिए AnyDesk इंस्टॉल करने को कहता है। सबसे सुरक्षित कदम क्या है?",
    options: [
      "रिफंड मिलने तक अस्थायी रूप से इंस्टॉल करें और बाद में हटा दें।",
      "पासवर्ड नहीं, केवल स्क्रीन कोड साझा करें।",
      "तुरंत फोन काट दें — वैध सपोर्ट को रिफंड के लिए कभी भी आपके फोन या कंप्यूटर के रिमोट कंट्रोल की जरूरत नहीं होती।",
    ],
    correctIndex: 2,
    explanation:
      "AnyDesk और TeamViewer जैसे रिमोट-एक्सेस ऐप स्कैमर को आपके डिवाइस पर OTP देखने और बैंकिंग ऐप चलाने की अनुमति दे देते हैं।",
  },
  {
    id: "q4",
    question: "इनमें से कौन-सा URL ब्रांड की नकल करने वाला फ़िशिंग लिंक होने की सबसे अधिक संभावना है?",
    options: [
      "https://www.hdfcbank.com/personal/ways-to-bank",
      "http://hdfc.kyc-verify-portal.xyz/login",
      "https://support.google.com/accounts",
    ],
    correctIndex: 1,
    explanation:
      "दूसरे URL में 'hdfc' को एक असंबंधित '.xyz' डोमेन ('kyc-verify-portal.xyz') के सबडोमेन के रूप में इस्तेमाल किया गया है, वह भी असुरक्षित HTTP पर।",
  },
  {
    id: "q5",
    question:
      "एक रिक्रूटर सोशल मीडिया पोस्ट लाइक करने के लिए रोज़ ₹5,000 देने की पेशकश करता है और जॉइनिंग से पहले ₹1,200 रिफंडेबल रजिस्ट्रेशन शुल्क मांगता है। यह क्या है?",
    options: [
      "एक सामान्य कॉर्पोरेट ऑनबोर्डिंग शुल्क।",
      "अग्रिम-शुल्क वाला फर्जी नौकरी स्कैम।",
      "जब तक वे ऑफर लेटर PDF भेजते हैं, तब तक सुरक्षित है।",
    ],
    correctIndex: 1,
    explanation:
      "असली नियोक्ता नौकरी देने से पहले उम्मीदवारों से रजिस्ट्रेशन, ट्रेनिंग या पोर्टल एक्टिवेशन शुल्क कभी नहीं मांगते।",
  },
  {
    id: "q6",
    question:
      "कस्टम और साइबर क्राइम का अधिकारी बनकर एक कॉलर आपको व्हाट्सएप वीडियो कॉल पर रखता है और कहता है कि जब तक आप वेरिफिकेशन राशि नहीं भेजते, आप 'डिजिटल अरेस्ट' में हैं। क्या सच है?",
    options: [
      "भारतीय या अंतरराष्ट्रीय पुलिस एजेंसियां वीडियो कॉल पर 'डिजिटल अरेस्ट' नहीं करतीं और न ही केस निपटाने के लिए पैसे ट्रांसफर करने को कहती हैं।",
      "सुरक्षित रहने के लिए आपको आधी राशि भेज देनी चाहिए।",
      "आपको यह कॉल परिवार के सदस्यों से गुप्त रखनी चाहिए।",
    ],
    correctIndex: 0,
    explanation:
      "'डिजिटल अरेस्ट' डर और अकेलेपन पर आधारित एक उगाही स्कैम है। कॉल काटें और सीधे आधिकारिक पुलिस या साइबर क्राइम हेल्पलाइन (1930) से जांच करें।",
  },
];

export function getEducationTopics(language: AppLanguage): ScamEducationTopic[] {
  return language === "hi" ? SCAM_EDUCATION_TOPICS_HI : SCAM_EDUCATION_TOPICS;
}

export function getQuizQuestions(language: AppLanguage): QuizQuestion[] {
  return language === "hi" ? SCAM_QUIZ_QUESTIONS_HI : SCAM_QUIZ_QUESTIONS;
}
