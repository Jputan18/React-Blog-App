import {Link} from 'react-router';
import {useEffect, useState} from 'react';

function BlogPostsPage(){
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts')
        .then(response => response.json())
        .then(data => setPosts(data))
        .catch(error => console.error('Error fetchhing posts:', error))
        .finally(() => setLoading(false));
    }, []);
    return(
        <main>
            <h1>Blog Posts</h1>
            {loading && <div className="spinner"></div>}
            {posts.map((post)=> (
                <article key={post.id}>
                    <h2>{post.title}</h2>
                    <p>{post.body.substring(0, 100)}</p>
                    <Link to={`/posts/${post.id}`}>Read more</Link>
                </article>
            ))}
        </main>
    );
}
export default BlogPostsPage;