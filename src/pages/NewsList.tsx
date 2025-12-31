import { useGetPostsQuery, useGetUsersQuery, PostWithAuthor } from '../store/api/newsApi';
import { useAppSelector } from '../store/hooks';
import { getTranslation } from '../utils/translations';
import NewsCard from '../components/NewsCard';
import SkeletonLoader from '../components/SkeletonLoader';
import { useMemo } from 'react';

const NewsList = () => {
  const language = useAppSelector((state) => state.language.language);
  const { data: posts, isLoading: postsLoading, error: postsError } = useGetPostsQuery();
  const { data: users, isLoading: usersLoading } = useGetUsersQuery();

  const postsWithAuthors: PostWithAuthor[] = useMemo(() => {
    if (!posts || !users) return [];

    return posts.map((post) => {
      const author = users.find((user) => user.id === post.userId);
      return {
        ...post,
        author: author || {
          id: 0,
          name: 'Unknown Author',
          username: 'unknown',
          email: '',
          phone: '',
          website: '',
        },
        thumbnailUrl: `https://picsum.photos/seed/${post.id}/400/300`,
      };
    });
  }, [posts, users]);

  if (postsLoading || usersLoading) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-8 sm:mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-gray-100 mb-3 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
            {getTranslation('allNews', language)}
          </h1>
          <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 lg:gap-8">
          {[...Array(10)].map((_, index) => (
            <SkeletonLoader key={index} />
          ))}
        </div>
      </div>
    );
  }

  if (postsError) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 mb-4">
            <svg className="w-8 h-8 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-red-600 dark:text-red-400 text-lg font-medium">
            {getTranslation('error', language)}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8 sm:mb-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-gray-100 mb-3 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
          {getTranslation('allNews', language)}
        </h1>
        <div className="h-1 w-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
        <p className="mt-4 text-gray-600 dark:text-gray-400 text-lg">
          {postsWithAuthors.length} {getTranslation('news', language).toLowerCase()}
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 lg:gap-8">
        {postsWithAuthors.map((post) => (
          <NewsCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default NewsList;

