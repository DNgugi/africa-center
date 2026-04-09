import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { getPostBySlug, Post } from '../services/wordpress';
export function BlogPost() {
  const {
    slug
  } = useParams<{
    slug: string;
  }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    async function fetchPost() {
      if (!slug) return;
      setLoading(true);
      setError('');
      const fetchedPost = await getPostBySlug(slug);
      if (fetchedPost) {
        setPost(fetchedPost);
      } else {
        setError('Post not found');
      }
      setLoading(false);
    }
    fetchPost();
  }, [slug]);
  // Format date
  const formattedDate = post?.date ? new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }) : '';
  // Get featured image URL if available
  const featuredImage = post?._embedded?.['wp:featuredmedia']?.[0]?.source_url;
  return <Layout>
      <div className="container mx-auto px-4 py-12">
        {loading ? <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div> : error ? <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-red-600 mb-4">{error}</h1>
            <Link to="/blog" className="text-blue-600 hover:text-blue-800">
              ← Return to blog
            </Link>
          </div> : post ? <article className="max-w-3xl mx-auto">
            <Link to="/blog" className="inline-block mb-6 text-blue-600 hover:text-blue-800">
              ← Back to Blog
            </Link>
            <h1 className="text-3xl md:text-4xl font-bold mb-4" dangerouslySetInnerHTML={{
          __html: post.title.rendered
        }} />
            <div className="text-gray-600 mb-6">
              Published on {formattedDate}
            </div>
            {featuredImage && <div className="mb-8">
                <img src={featuredImage} alt={post.title.rendered} className="w-full h-auto rounded-lg" />
              </div>}
            <div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{
          __html: post.content.rendered
        }} />
          </article> : null}
      </div>
    </Layout>;
}