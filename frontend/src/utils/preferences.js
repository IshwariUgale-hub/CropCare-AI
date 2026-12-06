export function formatDateByPreference(value, format = 'DD/MM/YYYY', includeTime = false) {
  if (!value) return 'N/A'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'N/A'

  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const year = date.getFullYear()
  let formatted = `${day}/${month}/${year}`

  if (format === 'MM/DD/YYYY') formatted = `${month}/${day}/${year}`
  if (format === 'YYYY-MM-DD') formatted = `${year}-${month}-${day}`

  if (includeTime) {
    formatted += `, ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
  }
  return formatted
}

const translations = {
  Hindi: {
    General: 'सामान्य', Notifications: 'सूचनाएं', Detection: 'पहचान', Security: 'सुरक्षा', About: 'जानकारी', 'Manage your application': 'अपना एप्लिकेशन प्रबंधित करें', 'Customize your CropCare AI experience and preferences.': 'CropCare AI का अनुभव और प्राथमिकताएं अनुकूलित करें।', 'Save Changes': 'बदलाव सहेजें', Dashboard: 'डैशबोर्ड', 'Disease Detection': 'रोग पहचान', 'Detection History': 'जांच इतिहास',
    'Crop Statistics': 'फसल आंकड़े', Weather: 'मौसम', Profile: 'प्रोफ़ाइल', Settings: 'सेटिंग्स',
    'Main Menu': 'मुख्य मेनू', Preferences: 'प्राथमिकताएं', Notifications: 'सूचनाएं',
    'Search anything...': 'कुछ भी खोजें...', 'Enable browser alerts': 'ब्राउज़र अलर्ट चालू करें',
    'No notifications yet.': 'अभी कोई सूचना नहीं है।', 'Your smart farming companion': 'आपका स्मार्ट खेती सहायक',
    'Monitor your crops and keep your farm healthy.': 'अपनी फसलों की निगरानी करें और खेत को स्वस्थ रखें।',
    'New Disease Detection': 'नई रोग जांच', 'Total Scans': 'कुल जांच', 'Healthy Crops': 'स्वस्थ फसलें',
    'Diseases Detected': 'पहचाने गए रोग', 'Average Confidence': 'औसत विश्वास स्तर',
    'Detection Activity': 'जांच गतिविधि', 'Last 7 Days': 'पिछले 7 दिन',
  },
  Marathi: {
    General: 'सामान्य', Notifications: 'सूचना', Detection: 'तपासणी', Security: 'सुरक्षा', About: 'माहिती', 'Manage your application': 'तुमचे ॲप व्यवस्थापित करा', 'Customize your CropCare AI experience and preferences.': 'CropCare AI चा अनुभव आणि प्राधान्ये सानुकूलित करा.', 'Save Changes': 'बदल जतन करा', Dashboard: 'डॅशबोर्ड', 'Disease Detection': 'पीक रोग ओळख', 'Detection History': 'तपासणी इतिहास',
    'Crop Statistics': 'पीक आकडेवारी', Weather: 'हवामान', Profile: 'प्रोफाइल', Settings: 'सेटिंग्ज',
    'Main Menu': 'मुख्य मेनू', Preferences: 'प्राधान्ये', Notifications: 'सूचना',
    'Search anything...': 'काहीही शोधा...', 'Enable browser alerts': 'ब्राउझर सूचना सुरू करा',
    'No notifications yet.': 'अद्याप कोणत्याही सूचना नाहीत.', 'Your smart farming companion': 'तुमचा स्मार्ट शेती सहाय्यक',
    'Monitor your crops and keep your farm healthy.': 'तुमच्या पिकांवर लक्ष ठेवा आणि शेती निरोगी ठेवा.',
    'New Disease Detection': 'नवीन रोग तपासणी', 'Total Scans': 'एकूण तपासण्या', 'Healthy Crops': 'निरोगी पिके',
    'Diseases Detected': 'आढळलेले रोग', 'Average Confidence': 'सरासरी विश्वास पातळी',
    'Detection Activity': 'तपासणी क्रिया', 'Last 7 Days': 'मागील ७ दिवस',
  },
}

export function translate(language, text) {
  return translations[language]?.[text] || text
}
