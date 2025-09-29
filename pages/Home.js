import React from 'react';
import './style.css';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";


// Images



import s1 from './image/s1.jpeg';
import s2 from './image/s2.webp';
import s3 from './image/s3.webp';
import s4 from './image/s4.jpg';
import p1 from './image/p1.webp';
import p2 from './image/p2.webp';
import p3 from './image/p3.webp';
import p4 from './image/p4.webp';
import cd1 from './image/cd1.webp';
import cd2 from './image/cd2.webp';
import cd3 from './image/cd3.webp';
import cd4 from './image/cd4.webp';
import cd5 from './image/cd5.webp';
import r1 from './image/r1.webp';
import r2 from './image/r2.webp';
import r3 from './image/r3.webp';
import f1 from './image/f1.jpg';
import f2 from './image/f2.jpg';
import f3 from './image/f3.jpg';
import f4 from './image/f4.jpg';
import f5 from './image/f5.jpg';
import f6 from './image/f6.jpg';

// Videos
import v1 from './video/v1.mp4';
import v2 from './video/v2.mp4';
import v3 from './video/v3.mp4';
import v4 from './video/v4.mp4';




const Home = () => {
  return (
    <div>

     

      {/* ✅ Carousel Section */}
      <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          {[s4, s1, s2, s3].map((imgSrc, idx) => (
            <div key={idx} className={`carousel-item ${idx === 0 ? 'active' : ''}`}>
              <img src={imgSrc} className="d-block w-100" alt={`Slide ${idx + 1}`} />
            </div>
          ))}
        </div>
       
        
       <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
      </div>

      {/* ✅ Watch & Shop Section */}
      <section className="my-5">
        <center><h3>WATCH & SHOP</h3></center>
        <div className="flex-container" >
          {[v1, v2, v3, v4].map((videoSrc, i) => (
            <div className="col" key={i}>
              <video
                className="video-container w-100"
                controls
                loop
                autoPlay
                muted
                playsInline
                preload="auto"
              >
                <source src={videoSrc} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          ))}
        </div>
      </section>

      {/* ✅ Occasion Ready Looks Section */}
      <section className="my-5">
        <center><h3>OCCASION READY LOOKS</h3></center>
        <div className="flex-container">
          {[cd1, cd2, cd3, cd4, cd5].map((src, i) => (
            <div className="image-wrapper" key={i}>
              <div className="new-badge">
                <span className="new-text">20%</span>
              </div>
              <div className="container">
                <img className="img1" src={src} alt={`Look ${i + 1}`} width="230px" height="220px" />
                <div className="overlay">Add cart</div>
                 
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ✅ Top Pick Section */}
      <section className="my-5">
        <center><h3 >TOP PICK</h3></center>
        <div className="f2">
          {[p4, p1, p2, p3].map((src, i) => (
            <img key={i} className="img" src={src} alt={`Pick ${i + 1}`} width="23%" style={{padding:"20px"}} />
          ))}
        </div>
      </section>

<div className='r' >
 <center> <h3>Customer Testimonials</h3></center><br/>
 <img className='r' src={r1} alt='' width={"32%"} height={"20%"}/>
 <img className='r' src={r2} alt='' width={"32%"} height={"20%"}/>
 <img className='r' src={r3} alt='' width={"32%"} height={"20%"}/>
</div>

{/* {footer content} */}
 <div className="container-fluid  text-white-50 footer   wow fadeIn" data-wow-delay="0.1s" style={{backgroundColor:"#341a0e"}}>
            <div className="flex-container py-9 px-9">
                <div className="row g-5">
                    <div className="col-lg-3 ">
                        <h5 className="text-white mb-4">Get In Touch</h5>
                        <p  className='p2'><i className="fa fa-map-marker-alt me-3" ></i>123 Street, New York, USA</p> 
                        <p className='p2'><i className="fa fa-phone-alt me-3"></i>+012 345 67890</p>
                        <p  className='p2'><i className="fa fa-envelope me-3"></i>info@example.com</p>
                        <br/><br/><br/><br/><br/>
                        <div className="d-flex ">
                            <a className="btn btn-outline-light btn-social" href="f"><i className="fab fa-twitter"></i></a>
                            <a className="btn btn-outline-light btn-social" href="f"><i className="fab fa-facebook-f"></i></a>
                            <a className="btn btn-outline-light btn-social" href="f"><i className="fab fa-youtube"></i></a>
                            <a className="btn btn-outline-light btn-social" href="f"><i className="fab fa-linkedin-in"></i></a>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6">
                        <h5 className="text-white mb-4">Quick Links</h5>
                        <a className='f5' href="f">Home</a>
                        <a  className='f5' href="f">Contact Us</a>
                        <a  className='f5' href="f">Blog</a>
                        <a  className='f5' href="f">Category</a>
                    </div>
                    <div className="col-lg-3 col-md-6  ">
                        <h5 className="text-white mb-4 ">Photo Gallery</h5>
                        <div className="row g-2 ">
                            <div className="col-4">
                                <img className="img-fluid rounded bg-light p-1" src={f1} alt="" width={"100px"} height={"10px"}/>
                            </div>
                            <div className="col-4">
                                <img className="img-fluid rounded bg-light p-1" src={f2} alt="" width={"100px"} height={"10px"}/>
                            </div>
                            <div className="col-4">
                                <img className="img-fluid rounded bg-light p-1" src={f3} alt="" width={"100px"} height={"10px"}/>
                            </div>
                            <div className="col-4">
                                <img className="img-fluid rounded bg-light p-1" src={f4} alt="" width={"100px"} height={"10px"}/>
                            </div>
                            <div className="col-4">
                                <img className="img-fluid rounded bg-light p-1" src={f5} alt=""/>
                            </div>
                            <div className="col-4">
                                <img className="img-fluid rounded bg-light p-1" src={f6} alt=""/>
                            </div>
                        </div>
                    </div>
                   
                </div>
            </div>
          <br/>
                        <div >
                        <center>    &copy; <a  style={{textDecoration:"none"}}   href="f">Your Site Name</a>, All Right Reserved.	Designed By  </center>
							
							
						
                        
            </div>
            </div>
      

    </div>
  );
};

export default Home;
