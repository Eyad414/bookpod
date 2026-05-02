import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Translations
const resources = {
  ar: {
    translation: {
      "app": {
        "title": "ماجيك بوك بود",
        "bookFor": "اصنع كتابًا سحريًا لطفلك!"
      },
      "home": {
        "subtitle": "اجعل طفلك بطل مغامرته الخاصة المخصصة. اختر عمره، وموضوعه المفضل، وسنصنع تحفة فنية من أجله!",
        "startBtn": "ابدأ بصنع الكتاب ✨",
        "feature1Title": "مواضيع ممتعة",
        "feature1Desc": "من الحيوانات إلى رحلات الفضاء!",
        "feature2Title": "صور جميلة",
        "feature2Desc": "أبيض وأسود، ملون، أو ممتاز (Pro).",
        "feature3Title": "هدية مثالية",
        "feature3Desc": "مطبوعة بمواد عالية الجودة."
      },
      "builder": {
        "yourBook": "كتابك",
        "step1": "البطل",
        "step2": "القصة",
        "step3": "نوع الكتاب",
        "step4": "معاينة",
        "starOfBook": "من هو نجم هذا الكتاب؟",
        "kidPhoto": "صورة الطفل (اختياري، تستخدم كمرجع للرسومات)",
        "uploadPhoto": "اضغط لرفع صورة",
        "kidName": "الاسم الأول للطفل",
        "kidNamePlaceholder": "مثال: أحمد",
        "bookName": "رسالة الإهداء / عنوان الكتاب",
        "bookNamePlaceholder": "مثال: مغامرة أحمد الكبيرة!",
        "shapeStory": "صمم القصة",
        "ageGroup": "الفئة العمرية",
        "years": "سنوات",
        "subject": "الموضوع / الفكرة",
        "bookType": "اختر نوع الكتاب",
        "bookTypeDesc": "كيف تريد أن نطبع هذا الكتاب؟",
        "bw": "أبيض وأسود",
        "bwDesc": "رائع ككتاب تلوين!",
        "color": "ملون بالكامل",
        "colorDesc": "رسومات نابضة بالحياة وجميلة.",
        "pro": "جودة ممتازة (Pro)",
        "proDesc": "غلاف صلب، صفحات أكثر وهدية مادية!",
        "almostReady": "أوشكنا على الانتهاء!",
        "summary": "ملخص طلب الطباعة",
        "heroNameLable": "اسم البطل:",
        "bookTitleLable": "عنوان الكتاب:",
        "ageGroupLable": "الفئة العمرية:",
        "themeLable": "الموضوع:",
        "printTypeLable": "نوع الطباعة:",
        "notSet": "لم يحدد",
        "bookPodMsg": "عند الاتصال بـ BookPod، سيتم إرسال هذه البيانات بشكل مثالي إلى آلات الطباعة.",
        "btnBack": "العودة",
        "btnNext": "الخطوة التالية",
        "btnComplete": "إكمال وطباعة 🖨️"
      }
    }
  },
  en: {
    translation: {
      "app": {
        "title": "MagicBook Pod",
        "bookFor": "Create a Magic Book for Your Kid!"
      },
      "home": {
        "subtitle": "Turn your child into the hero of their own personalized adventure. Choose their age, favorite subject, and we'll craft a masterpiece just for them!",
        "startBtn": "Start Building ✨",
        "feature1Title": "Fun Subjects",
        "feature1Desc": "From Animals to Space trips!",
        "feature2Title": "Beautiful Images",
        "feature2Desc": "B/W, Full Color, or Premium Pro.",
        "feature3Title": "Perfect Gift",
        "feature3Desc": "Printed with high-quality materials."
      },
      "builder": {
        "yourBook": "Your Book",
        "step1": "The Hero",
        "step2": "The Story",
        "step3": "Book Type",
        "step4": "Preview",
        "starOfBook": "Who is the star of this book?",
        "kidPhoto": "Kid's Photo (Optional, used for illustration reference)",
        "uploadPhoto": "Click to upload a photo",
        "kidName": "Kid's First Name",
        "kidNamePlaceholder": "e.g. Alex",
        "bookName": "Book Dedication Message / Title",
        "bookNamePlaceholder": "e.g. Alex's Big Adventure!",
        "shapeStory": "Shape the Story",
        "ageGroup": "Age Group",
        "years": "Years",
        "subject": "Subject / Theme",
        "bookType": "Select Book Type",
        "bookTypeDesc": "How would you like this printed?",
        "bw": "Black & White",
        "bwDesc": "Great as a coloring book!",
        "color": "Full Color",
        "colorDesc": "Vibrant, beautiful illustrations.",
        "pro": "Premium Quality (Pro)",
        "proDesc": "Hardcover, extra pages & physical gift!",
        "almostReady": "Almost ready!",
        "summary": "Your Print Order Summary",
        "heroNameLable": "Hero Name:",
        "bookTitleLable": "Book Title:",
        "ageGroupLable": "Age Group:",
        "themeLable": "Theme:",
        "printTypeLable": "Print Type:",
        "notSet": "Not set",
        "bookPodMsg": "When connected to BookPod, this dataset will be sent perfectly to the print machines.",
        "btnBack": "Back",
        "btnNext": "Next Step",
        "btnComplete": "Complete & Print 🖨️"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'ar', // default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false 
    }
  });

export default i18n;
