import React, { createElement } from 'react';
import { Link } from 'react-router-dom';
import { Post } from '../../services/wordpress';
interface PostCardProps {
  post: Post;
}
export function PostCard({
  post
}: PostCardProps) {
  // Format date
  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  // Get featured image URL if available
  const featuredImage = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
  // Create excerpt from rendered HTML
  const createExcerpt = (html: string) => {
    const div = document.createElement('div');
    div.innerHTML = html;
    const text = div.textContent || div.innerText || '';
    return text.length > 150 ? text.substring(0, 150) + '...' : text;
  };
  const excerpt = post.excerpt?.rendered ? createExcerpt(post.excerpt.rendered) : '';
  return <article className="bg-white rounded-lg shadow-md overflow-hidden transition-shadow hover:shadow-lg">
      {featuredImage && <div className="aspect-video w-full overflow-hidden">
          <img src={featuredImage} alt={post.title.rendered} className="w-full h-full object-cover transition-transform hover:scale-105" />
        </div>}
      <div className="p-6">
        <h2 className="text-xl font-bold mb-2">
          <Link to={`/blog/${post.slug}`} className="text-gray-900 hover:text-blue-600 transition-colors" dangerouslySetInnerHTML={{
          __html: post.title.rendered
        }} />
        </h2>
        <div className="text-sm text-gray-500 mb-4">{formattedDate}</div>
        <div className="prose prose-sm max-w-none mb-4">
          <p>{excerpt}</p>
        </div>
        <Link to={`/blog/${post.slug}`} className="inline-block text-blue-600 font-medium hover:text-blue-800 transition-colors">
          Read More →
        </Link>
      </div>
    </article>;
}