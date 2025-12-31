import { Link } from 'react-router-dom';
import { PostWithAuthor } from '../store/api/newsApi';
import { useAppSelector } from '../store/hooks';
import { getTranslation } from '../utils/translations';
import { getThumbnailUrl, getFallbackImage } from '../utils/imageUtils';
import { useState } from 'react';

interface NewsCardProps {
  post: PostWithAuthor;
}

const NewsCard = ({ post }: NewsCardProps) => {
  const language = useAppSelector((state) => state.language.language);
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  const thumbnailUrl = imageError ? getFallbackImage() : getThumbnailUrl(post.id);

  return (
    <Link
      to={`/post/${post.id}`}
      className="group block bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
    >
      <div className="relative h-48 sm:h-52 overflow-hidden bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-800">
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10"></div>
        <img
          src={thumbnailUrl}
          alt={post.title}
          onError={handleImageError}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-3 right-3 z-20">
          <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-semibold text-gray-700 dark:text-gray-300">
            #{post.id}
          </div>
        </div>
      </div>
      <div className="p-5 sm:p-6">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
          {post.title}
        </h2>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-4 line-clamp-3 leading-relaxed">
          {post.body}
        </p>
        <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
              {post.author.name.charAt(0).toUpperCase()}
            </div>
            <span className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 font-medium">
              {post.author.name.split(' ')[0]}
            </span>
          </div>
          <span className="text-xs sm:text-sm text-blue-600 dark:text-blue-400 font-semibold flex items-center gap-1 group-hover:gap-2 transition-all duration-300">
            {getTranslation('readMore', language)}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
};

export default NewsCard;

