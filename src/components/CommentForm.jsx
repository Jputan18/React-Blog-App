import {useState} from 'react';

function CommentForm({onAddComment}){
    const[name, setName]= useState('');
    const[comment, setComment]= useState('');
        function handleSubmit(event){
            event.preventDefault();
            onAddComment({author: name, text: comment});
            setName('');
            setComment('');
        }
        return(
            <form onSubmit={handleSubmit}>
                <label>
                    Name 
                    <input type="text" value={name} onChange={(event) => setName(event.target.value)} required />
                </label>
                <label>
                    Comment 
                    <textarea value={comment} onChange={(event)=> setComment(event.target.value)} required />
                </label>
                <button type="submit">Submit</button>
            </form>
        );
}
export default CommentForm;