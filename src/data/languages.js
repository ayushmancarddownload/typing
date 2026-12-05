// Nayi language add karne ke liye bas ek entry yahan jodein — page, nav, footer sab apne aap ban jayenge.
// itc = Google Input Tools ka transliteration code.

export const languages = [
  {
    slug: 'hindi', path: '', href: '/', name: 'Hindi', native: 'हिन्दी', short: 'HI',
    code: 'hi', itc: 'hi-t-i0-und', font: 'Noto Sans Devanagari', rtl: false,
    cacheKey: 'softhindi_text_cache', examples: [],
  },
  {
    slug: 'telugu', name: 'Telugu', native: 'తెలుగు', short: 'TE', code: 'te', itc: 'te-t-i0-und',
    font: 'Noto Sans Telugu', rtl: false, scriptName: 'Telugu script',
    regions: 'Andhra Pradesh and Telangana',
    about: 'Telugu is a Dravidian language written in the rounded Telugu script, an abugida where each consonant carries an inherent vowel that can be changed with vowel signs.',
    tip: 'Telugu words usually end in a vowel sound, so type the full word the way you say it, for example "pustakam" for పుస్తకం, and pick from the suggestions.',
    examples: [['namaste','నమస్తే'],['amma','అమ్మ'],['nanna','నాన్న'],['telugu','తెలుగు'],['pustakam','పుస్తకం'],['pani','పని'],['india','ఇండియా'],['bharatam','భారతం']],
  },
  {
    slug: 'tamil', name: 'Tamil', native: 'தமிழ்', short: 'TA', code: 'ta', itc: 'ta-t-i0-und',
    font: 'Noto Sans Tamil', rtl: false, scriptName: 'Tamil script',
    regions: 'Tamil Nadu and Puducherry, and it is also an official language in Sri Lanka and Singapore',
    about: 'Tamil is one of the oldest living classical languages in the world and is written in the Tamil script, which has a compact set of 12 vowels and 18 consonants.',
    tip: 'The Tamil script does not separate sounds like ka/ga or tha/dha, so one letter covers several English spellings. If the first suggestion is not what you meant, check the other options.',
    examples: [['vanakkam','வணக்கம்'],['amma','அம்மா'],['appa','அப்பா'],['tamil','தமிழ்'],['nandri','நன்றி'],['puthagam','புத்தகம்'],['thanneer','தண்ணீர்'],['pallikoodam','பள்ளிக்கூடம்']],
  },
  {
    slug: 'marathi', name: 'Marathi', native: 'मराठी', short: 'MR', code: 'mr', itc: 'mr-t-i0-und',
    font: 'Noto Sans Devanagari', rtl: false, scriptName: 'Devanagari script',
    regions: 'Maharashtra, where it is the official language',
    about: 'Marathi is an Indo-Aryan language written in Devanagari, the same script used for Hindi, but with its own vocabulary, grammar and a few extra sounds such as ळ.',
    tip: 'Marathi uses long vowels heavily. Typing "aai" gives आई and "shaala" gives शाळा, so double your vowels when the sound is long.',
    examples: [['namaskar','नमस्कार'],['aai','आई'],['baba','बाबा'],['maharashtra','महाराष्ट्र'],['marathi','मराठी'],['pustak','पुस्तक'],['dhanyavad','धन्यवाद'],['shala','शाळा']],
  },
  {
    slug: 'bengali', name: 'Bengali', native: 'বাংলা', short: 'BN', code: 'bn', itc: 'bn-t-i0-und',
    font: 'Noto Sans Bengali', rtl: false, scriptName: 'Bengali script',
    regions: 'West Bengal and Tripura in India, and it is the national language of Bangladesh',
    about: 'Bengali, also called Bangla, is written in the Bengali-Assamese script, which has a distinctive horizontal headline and a rich set of conjunct letters.',
    tip: 'Bengali spelling often differs from how English speakers romanise it. Type the sound ("dhonnobad") and use the suggestion list to pick the standard spelling ধন্যবাদ.',
    examples: [['nomoskar','নমস্কার'],['ma','মা'],['baba','বাবা'],['bangla','বাংলা'],['dhonnobad','ধন্যবাদ'],['boi','বই'],['jol','জল'],['bharot','ভারত']],
  },
  {
    slug: 'gujarati', name: 'Gujarati', native: 'ગુજરાતી', short: 'GU', code: 'gu', itc: 'gu-t-i0-und',
    font: 'Noto Sans Gujarati', rtl: false, scriptName: 'Gujarati script',
    regions: 'Gujarat, along with large Gujarati communities across India and abroad',
    about: 'Gujarati is an Indo-Aryan language whose script looks similar to Devanagari but drops the horizontal headline, giving the text a light, open appearance.',
    tip: 'Type naturally and let the suggestions do the work. Words like "gujarati" and "aabhar" convert into ગુજરાતી and આભાર in one step.',
    examples: [['namaste','નમસ્તે'],['ma','મા'],['gujarat','ગુજરાત'],['gujarati','ગુજરાતી'],['aabhar','આભાર'],['pustak','પુસ્તક'],['pani','પાણી'],['shala','શાળા']],
  },
  {
    slug: 'kannada', name: 'Kannada', native: 'ಕನ್ನಡ', short: 'KN', code: 'kn', itc: 'kn-t-i0-und',
    font: 'Noto Sans Kannada', rtl: false, scriptName: 'Kannada script',
    regions: 'Karnataka, where it is the official language',
    about: 'Kannada is a classical Dravidian language with a long literary tradition, written in the Kannada script, which is closely related to the Telugu script.',
    tip: 'Add the final vowel when you type, for example "neeru" for ನೀರು and "shaale" for ಶಾಲೆ. Kannada words rarely end in a bare consonant.',
    examples: [['namaskara','ನಮಸ್ಕಾರ'],['amma','ಅಮ್ಮ'],['kannada','ಕನ್ನಡ'],['dhanyavada','ಧನ್ಯವಾದ'],['pustaka','ಪುಸ್ತಕ'],['neeru','ನೀರು'],['shaale','ಶಾಲೆ'],['bharata','ಭಾರತ']],
  },
  {
    slug: 'malayalam', name: 'Malayalam', native: 'മലയാളം', short: 'ML', code: 'ml', itc: 'ml-t-i0-und',
    font: 'Noto Sans Malayalam', rtl: false, scriptName: 'Malayalam script',
    regions: 'Kerala, Lakshadweep and Mahe',
    about: 'Malayalam is a classical Dravidian language written in a rounded script that includes special letters called chillus, which represent pure consonant endings.',
    tip: 'Malayalam has many similar-sounding letters. If a suggestion looks slightly off, try doubling the consonant ("vellam" for വെള്ളം) or choose another option from the list.',
    examples: [['namaskaram','നമസ്കാരം'],['amma','അമ്മ'],['malayalam','മലയാളം'],['nanni','നന്ദി'],['pustakam','പുസ്തകം'],['vellam','വെള്ളം'],['school','സ്കൂൾ'],['keralam','കേരളം']],
  },
  {
    slug: 'punjabi', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', short: 'PA', code: 'pa', itc: 'pa-t-i0-und',
    font: 'Noto Sans Gurmukhi', rtl: false, scriptName: 'Gurmukhi script',
    regions: 'Punjab in India, and across Punjabi communities worldwide',
    about: 'Punjabi in India is written in the Gurmukhi script, which is closely tied to Sikh scripture and literature. In Pakistan it is commonly written in the Shahmukhi script.',
    tip: 'This tool outputs Gurmukhi. Type sounds as you say them, such as "sat sri akal" for ਸਤ ਸ੍ਰੀ ਅਕਾਲ, and use the number keys to select a suggestion.',
    examples: [['sat sri akal','ਸਤ ਸ੍ਰੀ ਅਕਾਲ'],['maa','ਮਾਂ'],['punjab','ਪੰਜਾਬ'],['punjabi','ਪੰਜਾਬੀ'],['dhanvad','ਧੰਨਵਾਦ'],['kitab','ਕਿਤਾਬ'],['pani','ਪਾਣੀ'],['pind','ਪਿੰਡ']],
  },
  {
    slug: 'odia', name: 'Odia', native: 'ଓଡ଼ିଆ', short: 'OR', code: 'or', itc: 'or-t-i0-und',
    font: 'Noto Sans Oriya', rtl: false, scriptName: 'Odia script',
    regions: 'Odisha, where it is the official language',
    about: 'Odia is a classical Indo-Aryan language written in the Odia script, known for its curved letterforms that developed from the practice of writing on palm leaves.',
    tip: 'Type word by word and confirm with Space. For longer sentences, check proper nouns like "odisha" (ଓଡ଼ିଶା) since spellings can vary between suggestions.',
    examples: [['namaskar','ନମସ୍କାର'],['maa','ମା'],['odia','ଓଡ଼ିଆ'],['odisha','ଓଡ଼ିଶା'],['dhanyabad','ଧନ୍ୟବାଦ'],['pothi','ପୋଥି'],['pani','ପାଣି'],['gaon','ଗାଁ']],
  },
  {
    slug: 'urdu', name: 'Urdu', native: 'اردو', short: 'UR', code: 'ur', itc: 'ur-t-i0-und',
    font: 'Noto Nastaliq Urdu', rtl: true, scriptName: 'Perso-Arabic (Nastaliq) script',
    regions: 'Pakistan, where it is the national language, and many parts of India',
    about: 'Urdu is written from right to left in a Perso-Arabic script, usually displayed in the flowing Nastaliq style. The editor on this page switches to right-to-left automatically.',
    tip: 'The cursor and text run right to left on this page. Type the English spelling as usual and the Urdu word appears in the correct direction.',
    examples: [['aadab','آداب'],['shukriya','شکریہ'],['urdu','اردو'],['kitab','کتاب'],['pani','پانی'],['dost','دوست'],['pakistan','پاکستان'],['zindagi','زندگی']],
  },
  {
    slug: 'nepali', name: 'Nepali', native: 'नेपाली', short: 'NE', code: 'ne', itc: 'ne-t-i0-und',
    font: 'Noto Sans Devanagari', rtl: false, scriptName: 'Devanagari script',
    regions: 'Nepal, where it is the official language, as well as Sikkim and other parts of India',
    about: 'Nepali is an Indo-Aryan language written in Devanagari. It shares the script with Hindi and Marathi but has its own vocabulary and spelling conventions.',
    tip: 'Because Nepali uses Devanagari, the typing rules are similar to Hindi. Try "aama" for आमा and "dhanyabad" for धन्यवाद.',
    examples: [['namaste','नमस्ते'],['aama','आमा'],['nepal','नेपाल'],['dhanyabad','धन्यवाद'],['kitab','किताब'],['pani','पानी'],['school','स्कुल'],['kathmandu','काठमाडौँ']],
  },
].map((l) => {
  const isHindi = l.slug === 'hindi';
  return {
    ...l,
    path: isHindi ? '' : `english-to-${l.slug}-typing`,
    href: isHindi ? '/' : `/english-to-${l.slug}-typing/`,
    cacheKey: l.cacheKey || `softhindi_text_cache_${l.code}`,
    ui: isHindi ? 'hi' : 'en',
  };
});

export const otherLanguages = languages.filter((l) => l.slug !== 'hindi');
