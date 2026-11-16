function BlogPost({title, content, author, date}){
    return(
        <article id="home">
            <h2>{title}</h2>
            <p>Written By {author} || {date}</p>
            <p>{content}</p>
        </article>
    );
}

export default BlogPost;