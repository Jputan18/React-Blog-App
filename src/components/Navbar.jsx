import {Link} from 'react-router';
import {useLogin} from '../context/LoginContext.jsx';

function Navbar(){
    const {user, logout} = useLogin();
    return(
    <nav>
        <Link to="/">Aaron's Blog</Link>
        <Link to="/posts">Blog  Posts</Link>
        <Link to="/contact">Contact</Link>

        {user ? (
            <button type="button" onClick={logout}>Logout</button>
        ) : (
            <Link to="/login">Log in</Link>
        )}
    </nav>
    );
}
export default Navbar;