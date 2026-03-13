import { BookOpen, Calendar } from 'lucide-react';

export function Blog() {
  const blogPosts = [
    {
      title: 'Understanding Today\'s Real Estate Market',
      excerpt: 'Stay informed about current market trends and what they mean for buyers and sellers.',
      date: 'January 15, 2026',
      category: 'Market Insights',
    },
    {
      title: 'Maximizing Your Property Value',
      excerpt: 'Expert tips on preparing your property for sale to achieve the best possible price.',
      date: 'January 10, 2026',
      category: 'Seller Tips',
    },
    {
      title: 'Investment Property Strategies',
      excerpt: 'Discover strategies for finding and managing profitable real estate investments.',
      date: 'January 5, 2026',
      category: 'Investment',
    },
  ];

  return (
    <section id="blog" className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Blog
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest insights and trends in real estate
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {blogPosts.map((post, index) => (
            <article
              key={index}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden cursor-pointer"
            >
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 text-sm text-[#544444] mb-3">
                  <BookOpen className="h-4 w-4" />
                  <span className="font-medium">{post.category}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Calendar className="h-4 w-4" />
                  <time>{post.date}</time>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}