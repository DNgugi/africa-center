import React, { useEffect, useState } from 'react';
import { Layout } from '../components/layout/Layout';
import { PostCard } from '../components/ui/PostCard';
import { getPosts, Post } from '../services/wordpress';
export function Blog() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const postsPerPage = 9;
  useEffect(() => {
    async function fetchPosts() {
      setLoading(true);
      const fetchedPosts = await getPosts(page, postsPerPage);
      if (fetchedPosts.length < postsPerPage) {
        setHasMore(false);
      }
      if (page === 1) {
        setPosts(fetchedPosts);
      } else {
        setPosts(prevPosts => [...prevPosts, ...fetchedPosts]);
      }
      setLoading(false);
    }
    fetchPosts();
  }, [page]);
  const loadMore = () => {
    setPage(prevPage => prevPage + 1);
  };
  return <Layout>
      <div className="container mx-auto px-4 py-12">
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-bold mb-4">Our Blog</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Stay updated with our latest news, articles, and insights.
          </p>
        </header>
        {/* Blog posts grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map(post => <PostCard key={post.id} post={post} />)}
        </div>
        {/* Loading and load more */}
        <div className="mt-12 text-center">
          {loading && <div className="flex justify-center mb-8">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>}
          {!loading && hasMore && <button onClick={loadMore} className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
              Load More Posts
            </button>}
          {!hasMore && posts.length > 0 && <p className="text-gray-500">
              You've reached the end of the posts.
            </p>}
        </div>
      </div>
    </Layout>;
}