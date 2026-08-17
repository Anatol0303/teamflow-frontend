import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
function Navbar() {
    type TokenPayload = {
        userId: number;
        email: string;
        role: string;
    };

    const token = localStorage.getItem('token');
    const navigate = useNavigate();

    let email = '';

    if (token) {
        const decoded = jwtDecode<TokenPayload>(token);
        email = decoded.email;
    }
    const handleLogout = () => {
        localStorage.removeItem('token');

        navigate('/');
    };
    return (
        <nav className="navbar navbar-dark bg-dark px-3">


            <span
                className="navbar-brand mb-0 h1 text-decoration-none"
            >
                TeamFlow
            </span>

            <div className="d-flex gap-2">
                {token && (
                    <>
                        <span className="text-light align-self-center">
                {email}
            </span>

                        <button
                            className="btn btn-outline-light"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;


