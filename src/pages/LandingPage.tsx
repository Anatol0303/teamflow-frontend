import { Link } from 'react-router-dom';

function LandingPage() {
    return (
        <div className="text-center mt-5">
            <h1 className="mb-4">Welcome to TeamFlow</h1>

            <p className="mb-4">
                Team management platform
            </p>

            <div className="d-flex justify-content-center gap-3">
                <Link
                    to="/login"
                    className="btn btn-primary"
                >
                    Login
                </Link>

                <Link
                    to="/register"
                    className="btn btn-outline-primary"
                >
                    Register
                </Link>
            </div>
        </div>
    );
}

export default LandingPage;