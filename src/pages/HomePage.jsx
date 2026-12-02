import {Link} from 'react-router'
import {useLogin} from '../context/LoginContext.jsx'

function HomePage() {
    const {user} = useLogin();
    return (
        <main className="home-page">
            <section>
                <h1>Welcome to Aaron's blog</h1>
                <p>Browse blog posts and read their comments. You can read posts without
                    signing in, but you need to log in to add a comment.
                </p>
                <h2>Using the blog</h2>
                <ul>
                    <li>1. Select a post to read it.</li>
                    <li>2. Read the comments on each of the posts.</li>
                    <li>3. You must log in to add your own comment.</li>
                </ul>
                <div>
                    <Link to="/posts">Explore the blog</Link>
                    {!user && <Link to="/login">Log in</Link>}
                </div>
            </section>
        </main>
    );
}
export default HomePage;