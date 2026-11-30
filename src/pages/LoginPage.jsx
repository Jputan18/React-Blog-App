import {useState} from 'react';
import {useNavigate, useLocation} from 'react-router';
import {useLogin} from '../context/LoginContext.jsx';

function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const {login} = useLogin();
    const navigate = useNavigate();
    const location = useLocation();

    function handleLogin(event) {
        event.preventDefault();
        login(username);
        navigate(location.state?.from || '/account');
    }
    return (
        <main>
            <h1>Log in</h1>
            <form onSubmit={handleLogin}>
                <label>
                    Username
                    <input 
                    type="text"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    required
                    />
                </label>
                <label>
                    Password
                    <input
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                    />
                </label>

                <button type="submit">Log in</button>
            </form>
        </main>
    );
}
export default LoginPage;