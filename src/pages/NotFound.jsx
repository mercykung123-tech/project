import { Link } from 'react-router';

function NotFound() {
  return (
    <div className="not-found">
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="btn-link">
        Back to Home
      </Link>
    </div>
  );
}

export default NotFound;
