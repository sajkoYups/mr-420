import Link from 'next/link';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  slug: string;
}

// Placeholder blog data - user will replace with actual data
const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Understanding Cannabis Strains',
    excerpt: 'Learn about the different types of cannabis strains and their unique effects. Discover which strain might be right for you.',
    date: '2024-01-15',
    slug: 'understanding-cannabis-strains',
  },
  {
    id: '2',
    title: 'The Benefits of Edibles',
    excerpt: 'Explore the advantages of cannabis edibles, including longer-lasting effects and precise dosing options for your needs.',
    date: '2024-01-10',
    slug: 'benefits-of-edibles',
  },
  {
    id: '3',
    title: 'Vape Pen Safety Guide',
    excerpt: 'Essential safety tips and best practices for using vape pens. Learn how to properly maintain and use your device.',
    date: '2024-01-05',
    slug: 'vape-pen-safety-guide',
  },
];

export default function BlogSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-white text-4xl font-bold font-poppins uppercase tracking-tight">
            Latest Blog Posts
          </h2>
          <Link
            href="/blog"
            className="text-white font-semibold hover:text-[var(--teal-accent)] transition-colors font-poppins uppercase text-sm tracking-wide"
          >
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-black border border-white rounded-lg p-6 flex flex-col h-full hover:border-[var(--teal-accent)] transition-colors"
            >
              <time className="text-white/60 text-sm font-light mb-3 font-poppins">
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
              <h3 className="text-white text-xl font-bold mb-3 font-poppins uppercase">
                {post.title}
              </h3>
              <p className="text-white/80 text-base font-light mb-4 flex-1 font-poppins">
                {post.excerpt}
              </p>
              <Link
                href={`/blog/${post.slug}`}
                className="text-[var(--teal-accent)] hover:text-[var(--teal-secondary)] font-semibold transition-colors font-poppins uppercase text-sm tracking-wide inline-flex items-center"
              >
                Read More
                <svg
                  className="w-4 h-4 ml-2"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

