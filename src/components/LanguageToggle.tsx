import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setLanguage } from '../store/slices/languageSlice';
import type { Language } from '../store/slices/languageSlice';

const LanguageToggle = () => {
  const dispatch = useAppDispatch();
  const language = useAppSelector((state) => state.language.language);

  const handleLanguageChange = (lang: Language) => {
    dispatch(setLanguage(lang));
  };

  return (
    <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1 border border-gray-200 dark:border-gray-700 shadow-sm">
      <button
        onClick={() => handleLanguageChange('en')}
        className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all duration-300 ${
          language === 'en'
            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700'
        }`}
      >
        EN
      </button>
      <button
        onClick={() => handleLanguageChange('ar')}
        className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all duration-300 ${
          language === 'ar'
            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700'
        }`}
      >
        AR
      </button>
    </div>
  );
};

export default LanguageToggle;

