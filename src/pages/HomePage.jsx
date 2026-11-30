import {Link} from 'react-router'

function HomePage() {
    return (
        <main className="home-page">
            <section>
                <h1>Welcome to Aaron's blog</h1>
                <p>You will be able to read posts, but will need to sign in to leave comments.</p>
                <div>
                    <Link to="/posts">Explore the blog</Link>
                    <Link to="/login">Log in</Link>
                </div>
            </section>
        </main>
    );
}
export default HomePage;