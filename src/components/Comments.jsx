import {useEffect, useState} from 'react';
import CommentForm from './CommentForm';

function Comments({postId}) {
    const[commentList, setCommentList]=useState([]);
    function addComment(newComment){
        fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`, {
            method: 'POST',
            body: JSON.stringify({
                postId: postId,
                name:  newComment.author,
                body: newComment.text,
            }),
            headers: {
              'Content-type': 'application/json; charset=UTF-8',
            },
        })
            .then(response => response.json())
            .then(data => setCommentList([...commentList, data]))
            .catch(error => console.error('Error posting comment:', error));
    }

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
        .then(response => response.json())
        .then(data => setCommentList(data))
        .catch(error => console.error('Error getting comments:', error));

    }, [postId]);
    return(
        <section>
            <h2>Comments</h2>
            {commentList.length === 0 &&(
                <p>No comments yet. Be the first to comment!</p>
            )}
            <ul>
                {commentList.map((comment)=>(
                    <li key={comment.id}>
                        <strong>{comment.name}</strong>
                        <p>{comment.body}</p>
                    </li>
                ))}
            </ul>
            <CommentForm onAddComment={addComment} />
            
        </section>
    );
}
export default Comments;