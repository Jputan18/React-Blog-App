import { BrowserRouter, Routes, Route } from "react-router";
import BlogPostsPage from "./pages/BlogPostsPage";
import IndividualPostPage from "./pages/IndividualPostPage";
import ContactPage from "./pages/ContactPage";
import Navbar from './components/Navbar';

function App(){
  return(
    <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={<BlogPostsPage />} />
      <Route path="/posts/:postId" element={<IndividualPostPage />} />
      <Route path="/contact" element={<ContactPage />} />
    </Routes>
    </BrowserRouter>
  );
}
export default App;