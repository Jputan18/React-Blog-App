import BlogPostsPage from "./pages/BlogPostsPage";
import IndividualPostPage from "./pages/IndividualPostPage";
import ContactPage from "./pages/ContactPage";
import Navbar from './components/Navbar';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import {useLogin} from './context/LoginContext.jsx';
import AccountPage from "./pages/AccountPage.jsx";

function SignedInRoute({children}) {
  const {user} = useLogin();
  if(!user){
    return <Navigate to="/login" replace />;
  }
  return children;
}

function App(){
  return(
    <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element ={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/posts" element={<BlogPostsPage />} />
      <Route path="/posts/:postId" element={<IndividualPostPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route
        path="/account"
        element={
          <SignedInRoute>
          <AccountPage />
          </SignedInRoute>
        }
      />
    </Routes>
    </BrowserRouter>
  );
}
export default App;