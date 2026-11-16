import {Link} from 'react-router';
import {posts} from '../data/blogData';

function Navbar(){
    return(
    <nav>
        <Link to="/">Blog  Posts</Link>
        <Link to={`/posts/${posts[0].id}`}>Individual Post</Link>
        <Link to="/contact">Contact</Link>
    </nav>
    );
}
export default Navbar;