import en from '../i18n/en.json';
import local from '../i18n/local.json';

export const getTranslation = (key) => {
    const lang = localStorage.getItem('lang') || 'en';
    const translations = lang === 'en' ? en : local;
    return translations[key] || key;
};
