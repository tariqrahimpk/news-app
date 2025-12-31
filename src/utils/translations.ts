import { Language } from '../store/slices/languageSlice';

export const translations: Record<Language, Record<string, string>> = {
  en: {
    news: 'News',
    author: 'Author',
    readMore: 'Read more',
    back: 'Back',
    loading: 'Loading...',
    error: 'Error loading news',
    postDetails: 'Post Details',
    contactInfo: 'Contact Information',
    email: 'Email',
    phone: 'Phone',
    website: 'Website',
    allNews: 'All News',
    allRightsReserved: 'All rights reserved',
    privacyPolicy: 'Privacy Policy',
    terms: 'Terms & Conditions',
  },
  ar: {
    news: 'الأخبار',
    author: 'الكاتب',
    readMore: 'اقرأ المزيد',
    back: 'رجوع',
    loading: 'جاري التحميل...',
    error: 'خطأ في تحميل الأخبار',
    postDetails: 'تفاصيل المقال',
    contactInfo: 'معلومات الاتصال',
    email: 'البريد الإلكتروني',
    phone: 'الهاتف',
    website: 'الموقع',
    allNews: 'جميع الأخبار',
    allRightsReserved: 'جميع الحقوق محفوظة',
    privacyPolicy: 'سياسة الخصوصية',
    terms: 'الشروط والأحكام',
  },
};

export const getTranslation = (key: string, language: Language): string => {
  return translations[language][key] || key;
};

