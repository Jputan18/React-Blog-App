import {useState} from 'react';

function CommentForm({onAddComment, username}){
    const [comment, setComment] = useState('');
    function handleComment(event) {
        event.preventDefault();
        onAddComment({author: username, text: comment});
        setComment('');
    }
        return(
            <form onSubmit={handleComment}>
                <p>Commenting as {username}</p>
                <label>
                    Comment 
                    <textarea value={comment} onChange={(event)=> setComment(event.target.value)} required />
                </label>
                <button type="submit">Submit</button>
            </form>
        );
}
export default CommentForm;