export function getUI(lang) {
  if (lang.ui === 'hi') {
    return {
      dark: 'डार्क मोड सक्रिय', light: 'लाइट मोड सक्रिय', empty: 'एडिटर खाली है!',
      copied: 'क्लिपबोर्ड में कॉपी हो गया! ✨', nothingToSave: 'सेव करने के लिए कुछ नहीं है!',
      downloaded: 'फ़ाइल डाउनलोड हो गई! 📁', cleared: 'वर्कस्पेस साफ हो गया 🧹',
      words: 'शब्द (Words)', chars: 'अक्षर (Chars)',
      scrollHint: 'विस्तृत हिंदी टाइपिंग गाइड और नियम (2500+ शब्द नीचे पढ़ें)',
      modalTitle: 'पूरा टेक्स्ट मिटाना चाहते हैं?',
      modalDesc: 'क्या आप वाकई एडिटर से सारा टेक्स्ट मिटाना चाहते हैं? यह क्रिया पूर्ववत नहीं की जा सकेगी।',
      cancel: 'रद्द करें', confirm: 'हाँ, मिटाएं',
      navEditor: 'हिंदी टाइपिंग एडिटर', navGuide: 'टाइपिंग गाइड (2500+ शब्द)',
      navSave: 'दस्तावेज़ सेव करें (.txt)', navCopy: 'टेक्स्ट कॉपी करें', navClear: 'वर्कस्पेस साफ़ करें',
    };
  }
  return {
    dark: 'Dark mode on', light: 'Light mode on', empty: 'The editor is empty!',
    copied: 'Copied to clipboard! ✨', nothingToSave: 'Nothing to save yet!',
    downloaded: 'File downloaded! 📁', cleared: 'Workspace cleared 🧹',
    words: 'Words', chars: 'Characters',
    scrollHint: `Read the full ${lang.name} typing guide below`,
    modalTitle: 'Clear all text?',
    modalDesc: 'Do you really want to remove everything from the editor? This cannot be undone.',
    cancel: 'Cancel', confirm: 'Yes, clear it',
    navEditor: `${lang.name} typing editor`, navGuide: `${lang.name} typing guide`,
    navSave: 'Save as .txt', navCopy: 'Copy text', navClear: 'Clear workspace',
  };
}
