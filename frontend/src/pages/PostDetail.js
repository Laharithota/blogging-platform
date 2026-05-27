import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [commentContent, setCommentContent] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editingCommentContent, setEditingCommentContent] = useState('');

  const user = JSON.parse(localStorage.getItem('user')) || null;
  const token = localStorage.getItem('token');
  const isAuthenticated = !!token;

  useEffect(() => {
    fetchPost();
    fetchComments();
  }, [id]);

  const fetchPost = async () => {
    try {
      const response = await axios.get(`/api/posts/${id}`);
      setPost(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch post');
    } finally {
      setLoading(false);
    }
  };

  const fetchComments = async () => {
    try {
      const response = await axios.get(`/api/comments/post/${id}`);
      setComments(response.data);
    } catch (err) {
      console.error('Failed to fetch comments');
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentContent.trim() || !isAuthenticated) return;

    setSubmittingComment(true);
    try {
      const response = await axios.post(
        '/api/comments',
        { content: commentContent, postId: id },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setComments([response.data, ...comments]);
      setCommentContent('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add comment');
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (window.confirm('Are you sure you want to delete this comment?')) {
      try {
        await axios.delete(`/api/comments/${commentId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setComments(comments.filter(c => c._id !== commentId));
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete comment');
      }
    }
  };

  const handleEditComment = async (commentId, newContent) => {
    try {
      const response = await axios.put(
        `/api/comments/${commentId}`,
        { content: newContent },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setComments(comments.map(c => c._id === commentId ? response.data : c));
      setEditingCommentId(null);
      setEditingCommentContent('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update comment');
    }
  };

  const handleDeletePost = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await axios.delete(`/api/posts/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        navigate('/');
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete post');
      }
    }
  };

  if (loading) return <div className="container"><div className="loading">Loading post...</div></div>;
  if (error) return <div className="container"><div className="error-message">{error}</div></div>;
  if (!post) return <div className="container"><div className="error-message">Post not found</div></div>;

  return (
    <div className="container">
      <div className="post-detail">
        <div className="post-header">
          <h1 className="post-title">{post.title}</h1>
          <div className="post-meta">
            <span>By <strong>{post.author.username}</strong></span>
            <span> | </span>
            <span>{new Date(post.createdAt).toLocaleDateString()} {new Date(post.createdAt).toLocaleTimeString()}</span>
          </div>
          {isAuthenticated && user?.id === post.author._id && (
            <div className="post-actions">
              <Link to={`/post/${id}/edit`}>
                <button className="button secondary">Edit</button>
              </Link>
              <button onClick={handleDeletePost} className="button danger">Delete</button>
            </div>
          )}
        </div>

        <div className="post-content">{post.content}</div>

        {/* Comments Section */}
        <div className="comments-section">
          <h2 className="comments-title">Comments</h2>

          {isAuthenticated ? (
            <form onSubmit={handleAddComment} className="comment-form">
              <div className="form-group">
                <label htmlFor="commentContent">Add a comment</label>
                <textarea
                  id="commentContent"
                  value={commentContent}
                  onChange={(e) => setCommentContent(e.target.value)}
                  placeholder="Write your comment here..."
                  style={{ minHeight: '100px' }}
                />
              </div>
              <button type="submit" className="button" disabled={submittingComment}>
                {submittingComment ? 'Posting...' : 'Post Comment'}
              </button>
            </form>
          ) : (
            <div className="empty-state">
              <p><Link to="/login">Login</Link> to comment on this post</p>
            </div>
          )}

          {comments.length === 0 ? (
            <div className="empty-state">
              <p>No comments yet. Be the first to comment!</p>
            </div>
          ) : (
            <div className="comment-list">
              {comments.map((comment) => (
                <div key={comment._id} className="comment">
                  <div className="comment-author">{comment.author.username}</div>
                  <div className="comment-date">
                    {new Date(comment.createdAt).toLocaleDateString()} {new Date(comment.createdAt).toLocaleTimeString()}
                  </div>
                  {editingCommentId === comment._id ? (
                    <div>
                      <textarea
                        value={editingCommentContent}
                        onChange={(e) => setEditingCommentContent(e.target.value)}
                        style={{ width: '100%', minHeight: '80px', marginBottom: '0.5rem' }}
                      />
                      <div className="comment-actions">
                        <button
                          onClick={() => handleEditComment(comment._id, editingCommentContent)}
                          className="button secondary"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingCommentId(null)}
                          className="button secondary"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="comment-content">{comment.content}</div>
                      {isAuthenticated && user?.id === comment.author._id && (
                        <div className="comment-actions">
                          <button
                            onClick={() => {
                              setEditingCommentId(comment._id);
                              setEditingCommentContent(comment.content);
                            }}
                            className="button secondary"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteComment(comment._id)}
                            className="button danger"
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PostDetail;
