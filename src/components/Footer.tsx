import { useAppSelector } from '../store/hooks';
import { getTranslation } from '../utils/translations';

const Footer = () => {
    const language = useAppSelector((state) => state.language.language);
    const year = new Date().getFullYear();

    return (
        <footer className="mt-auto bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 transition-theme duration-300">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

                    {/* Left */}
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        © {year}{' '}
                        <span className="font-semibold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                            {getTranslation('news', language)}
                            <h1>there are more things</h1>
                        </span>
                        . {getTranslation('allRightsReserved', language)}
                    </p>

                    {/* Right */}
                    <div className="flex items-center gap-4 text-sm">
                        <span className="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer">
                            {getTranslation('privacyPolicy', language)}
                        </span>
                        <span className="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer">
                            {getTranslation('terms', language)}
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
