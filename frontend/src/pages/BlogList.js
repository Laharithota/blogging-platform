import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function BlogList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await axios.get('/api/posts');
      setPosts(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch posts');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="container"><div className="loading">Loading posts...</div></div>;
  if (error) return <div className="container"><div className="error-message">{error}</div></div>;

  return (
    <div className="container">
      <h1 style={{ marginBottom: '2rem', color: '#2c3e50' }}>Latest Blog Posts</h1>
      {posts.length === 0 ? (
        <div className="empty-state">
          <h2>No posts yet</h2>
          <p>Be the first to create a blog post!</p>
        </div>
      ) : (
        <div className="blog-list">
          {posts.map((post) => (
            <Link key={post._id} to={`/post/${post._id}`} className="blog-card">
              <h2 className="blog-title">{post.title}</h2>
              <p className="blog-author">By {post.author.username}</p>
              <p className="blog-date">
                {new Date(post.createdAt).toLocaleDateString()} {new Date(post.createdAt).toLocaleTimeString()}
              </p>
              <p className="blog-excerpt">
                {post.content.substring(0, 150)}...
              </p>
              <span className="read-more">Read More →</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default BlogList;
