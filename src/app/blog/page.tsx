import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { fetchPosts } from '@/lib/api';

/**
 * Blog page component.
 *
 * Renders the blog page with a featured post and a grid of other posts.
 *
 * @returns {ReactElement} The rendered blog page.
 */
export default async function Blog() {
  const posts = await fetchPosts();
  const featuredPost = posts.find(post => post.featured);
  const gridPosts = posts.filter(post => !post.featured);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Featured Post Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <img
                  src={`https://picsum.photos/seed/${featuredPost?.slug}/600/400.jpg`}
                  alt={featuredPost?.title}
                  className="w-full h-96 object-cover rounded-lg shadow-lg"
                />
              </div>
              <div className="order-1 lg:order-2">
                <div className="mb-4">
                  <span className="text-sm text-blue-600 font-semibold">Featured Post</span>
                </div>
                <h1 className="text-4xl font-bold text-gray-900 mb-6">
                  {featuredPost?.title}
                </h1>
                <p className="text-gray-600 text-lg mb-8">
                  {featuredPost?.summary}
                </p>
                <Link
                  href={`/blog/${featuredPost?.slug}`}
                  className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                >
                  Read more
                  <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Posts Grid */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-12">All Posts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {gridPosts.map((post) => (
                <div key={post.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <img
                    src={`https://picsum.photos/seed/${post.slug}/400/400.jpg`}
                    alt={post.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 mb-6 line-clamp-3">
                      {post.summary}
                    </p>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Read more
                      <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
