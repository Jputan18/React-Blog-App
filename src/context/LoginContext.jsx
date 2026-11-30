import { createContext, useContext, useState } from "react";

const LoginContext = createContext();
export function LoginInfo({children}) {
    const [user, setUser] = useState(localStorage.getItem('blogUsername'));
    function login(username) {
        localStorage.setItem('blogUsername', username);
        setUser(username);
    }
    function logout(){
        localStorage.removeItem('blogUsername');
        setUser(null);
    }

    return (
        <LoginContext.Provider value={{user, login, logout}}>
            {children}
        </LoginContext.Provider>
    );
}
export function useLogin(){
    return useContext(LoginContext);
}