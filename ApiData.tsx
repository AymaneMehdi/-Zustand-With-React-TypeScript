import { FC, useEffect } from 'react';
import { useApiStore } from '../store';

const ApiData: FC = () => {
  const { posts, users, loading, error, fetchPosts, fetchUsers, clearData } =
    useApiStore();

  useEffect(() => {
    // Optional: Fetch data on component mount
    // fetchPosts();
  }, []);

  return (
    <div className="api-container">
      <h2>API Data Fetching</h2>
      
      <div className="button-group">
        <button onClick={fetchPosts} disabled={loading} className="btn btn-primary">
          {loading ? 'Loading Posts...' : 'Fetch Posts'}
        </button>
        <button onClick={fetchUsers} disabled={loading} className="btn btn-primary">
          {loading ? 'Loading Users...' : 'Fetch Users'}
        </button>
        <button onClick={clearData} className="btn btn-secondary">
          Clear Data
        </button>
      </div>

      {error && (
        <div className="error-message">
          <strong>Error:</strong> {error}
        </div>
      )}

      {loading && <p className="loading-message">Loading data...</p>}

      {posts.length > 0 && (
        <div className="api-section">
          <h3>Posts ({posts.length})</h3>
          <div className="data-list">
            {posts.map((post) => (
              <div key={post.id} className="data-card">
                <h4>{post.title}</h4>
                <p>{post.body}</p>
                <small>Post ID: {post.id}</small>
              </div>
            ))}
          </div>
        </div>
      )}

      {users.length > 0 && (
        <div className="api-section">
          <h3>Users ({users.length})</h3>
          <div className="data-list">
            {users.map((user) => (
              <div key={user.id} className="data-card">
                <h4>{user.name}</h4>
                <p>
                  <strong>Email:</strong> {user.email}
                </p>
                <p>
                  <strong>Phone:</strong> {user.phone}
                </p>
                <p>
                  <strong>Website:</strong> {user.website}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {!loading && posts.length === 0 && users.length === 0 && !error && (
        <p className="empty-message">Click buttons to fetch data from API</p>
      )}
    </div>
  );
};

export default ApiData;
