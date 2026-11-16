import {useParams} from "react-router";
import {useEffect, useState} from 'react';
import Comments from '../components/Comments';

function IndividualPostPage(){
    const{postId} = useParams();
    const[post, setPost] = useState(null);
    const[user, setUser] = useState(null);
    const[loading, setLoading] = useState(true);
    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
            .then(response => response.json())
            .then(data => {
                setPost(data);
                return fetch(`https://jsonplaceholder.typicode.com/users/${data.userId}`);
            })
            .then(response => response.json())
            .then(data => setUser(data))
            .catch(error => console.error("Error fetching post:", error))
            .finally(() => setLoading(false));
    }, [postId]);
    if(loading){
        return <main><div className="spinner"></div></main>
    }
    return(
        <main>
            <h1>{post.title}</h1>
            <p>Written by {user.name}</p>
            <p>{post.body}</p>
            <Comments key={post.id} postId={post.id}/>
        </main>
    );
}

export default IndividualPostPage;