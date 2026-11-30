import {Link} from 'react-router';
import {useLogin} from '../context/LoginContext.jsx';

function AccountPage() {
    const {user} = useLogin();

    return (
        <main>
            <h1>Welcome, {user}</h1>
            <p>You are now signed in.</p>
            <Link to="/posts"> Go to blog posts</Link>
        </main>
    );
}
export default AccountPage;