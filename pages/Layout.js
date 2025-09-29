import { Outlet,Link } from "react-router-dom";
import { Navbar, Nav, Container } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';



const Layout=()=>{
    return(
        //  <>
        //   <nav>
        //     <ul>
        //         <li>
        //             <Link to="/">Home</Link>
        //         </li>
        //         <li>
        //             <Link to="/blogs">Blogs</Link>
        //         </li>
        //         <li>
        //             <Link to="/contact">Contact</Link>
        //         </li>
        //     </ul>
        //   </nav>
        //   <Outlet/>
        // </>

    
        <header>
           <link href="img/favicon.ico" rel="icon"></link>

 <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.10.0/css/all.min.css" rel="stylesheet" />
    <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.4.1/font/bootstrap-icons.css" rel="stylesheet" />


        <Navbar   expand="lg" style={{backgroundColor:"#341a0e" }}>
          <Container  >
            <Navbar.Brand href="/" style={{color:"white",marginLeft:"5%" }}>GNP Boutique</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto"  >
                
                <Nav.Link as={Link} to="/" style={{color:"white",marginLeft:"25%",fontSize:"x-large",}}> Home</Nav.Link> 
                <Nav.Link as={Link} to="/Contact" style={{color:"white",marginLeft:"25%",fontSize:"x-large"}}>Contact</Nav.Link>
                <Nav.Link as={Link}  to="/Category" className="nav-link dropdown-toggle" data-bs-toggle="dropdown" style={{color:"white",marginLeft:"25%",fontSize:"x-large"}}>Category</Nav.Link>
                
                 <div className="nav-item dropdown">
                           
                            <div className="dropdown-menu rounded-0 m-0">
                                <a href="./fancysaree" className="dropdown-item">Fancy Sarees</a>
                                <a href="drop" className="dropdown-item"> Pure Silk Sarees</a>
                                <a href="drop" className="dropdown-item">Traditional & Heritage Sarees</a>
                                <a href="drop" className="dropdown-item">Cotton Sarees</a>
                                <a href="drop" className="dropdown-item">Half Sarees</a>
                                <a href="drop" className="dropdown-item"> Kanchipuram Pattu Sarees</a>
                            </div>
                        </div>
  
               <Nav.Link as={Link} to="/Blog" style={{color:"white",marginLeft:"25%",fontSize:"x-large"}}>Blog</Nav.Link>
              <Nav.Link as={Link} to="/" style={{color:"white" ,marginLeft:"25%",fontSize:"x-large"}}><i className="bi bi-search" ></i> </Nav.Link>
              <Nav.Link as={Link} to="/" style={{color:"white",marginLeft:"25%",fontSize:"x-large"}}><i className="bi bi-heart"></i> </Nav.Link>
              {/* <Nav.Link as={Link} to="/" style={{color:"white"}}></Nav.Link> */}
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>
       
         <Outlet />
      </header>
    )
}
export default Layout;
