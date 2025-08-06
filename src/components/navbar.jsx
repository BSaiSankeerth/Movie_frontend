// import { Link } from "react-router-dom";
// import '../css/Navbar.css';
// function Navbar()
// {
//     return (
//         <nav className="navbar">
//             <div className="navbar-brand">
//                 <Link to="/"> Movie App</Link>
//             </div>
//             <div className="navbar-link">
//                 <Link to="/" className="nav-link">Home</Link>
//                 <Link to="/fav" className="nav-link">Fav</Link>
//             </div>
//         </nav>
//     )
// }

// export default Navbar 

import { Link } from "react-router-dom";
import '../css/Navbar.css';

function Navbar({ isLoggedIn, onLogout }) {
    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/"> Movie App</Link>
            </div>
            <div className="navbar-links">
                {isLoggedIn && (
                    <>
                        <Link to="/" className="nav-link">Home</Link>
                        <Link to="/Fav" className="nav-link">Favorites</Link>
                    </>
                )}
            </div>
            <div className="navbar-auth">
                {isLoggedIn ? (
                    <button onClick={onLogout} className="nav-button">Logout</button>
                ) : (
                    <>
                        <Link to="/login" className="nav-link">Login</Link>
                        <Link to="/register" className="nav-link">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;