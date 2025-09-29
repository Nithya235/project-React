import ReactDOM from "react-dom/client";
import { BrowserRouter,Routes,Route } from "react-router-dom";
import Layout from "./pages/Layout";
import Contact from "./pages/Contact";

import Home from "./pages/Home";
import Blog from "./pages/Blog";
import Fancysaree from "./pages/Fancysaree";



export default function App()
{
    return(
        <BrowserRouter >
         <Routes  >
            <Route path="/" element={<Layout/>}>
               <Route index element={<Home/>}/>
               <Route path="contact" element={<Contact/>}/>
              <Route path="blog" element={<Blog/>}/>
                <Route path="Fancysaree" element={<Fancysaree/>}/>
             
            </Route>
         </Routes>
        </BrowserRouter>

        
    )
}
const r1=ReactDOM.createRoot(document.getElementById('root'));
r1.render(<App/>)