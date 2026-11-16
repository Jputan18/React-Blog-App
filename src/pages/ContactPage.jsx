function ContactPage(){
    return(
        <main>
            <h1>Contact</h1>
            <form onSubmit={(event)=>event.preventDefault()}>
                <label>
                    Name
                    <input type="text" name="name" />
                </label>
                <label>
                    Email
                    <input type="email" name="email" />
                </label>
                <label>
                    Message
                    <textarea name ="message" />
                </label>
                <button type="submit">Submiit</button>
            </form>
        </main>
    );
}

export default ContactPage;