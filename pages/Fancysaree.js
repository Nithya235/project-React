import fp1 from './image/fp1.webp';
import fp2 from './image/fp2.webp';
import fp3 from './image/fp3.webp';
import fp4 from './image/fp4.jpg';
import fp5 from './image/fp5.webp';
import fp6 from './image/fp6.webp';
import fp7 from './image/fp7.webp';
import fp8 from './image/fp8.jpg';
import fp9 from './image/fp9.jpg';
import fp10 from './image/fp10.jpg';
import fp11 from './image/fp11.jpeg';
import f1 from './image/f1.jpg';
import f2 from './image/f2.jpg';
import f3 from './image/f3.jpg';
import f4 from './image/f4.jpg';
import f5 from './image/f5.jpg';
import f6 from './image/f6.jpg';




const FancySaree=()=>{
    return(
        <div>
           <div id="carouselExampleSlidesOnly" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src={fp1} className="d-block w-100" alt="..." />
    </div>
    
  </div>
</div>

 <section className="my-5">
        <center><h3>OCCASION READY LOOKS</h3></center>
        <div className="flex-container">
          {[fp2, fp3, fp4, fp5, fp6, fp7, fp8, fp9, fp10, fp11 ].map((src, i) => (
            <div className="image-wrapper" key={i}>
              <div className="new-badge">
                <span className="new-text">20%</span>
              </div>
              <div className="container">
                <img className="img1" src={src} alt={`Look ${i + 1}`} width="230px" height="220px" />
                <div className="overlay">Rs.1150</div>
                 
              </div>
            </div>
          ))}
        </div>
      </section>


{/* {footer content} */}
 <div className="container-fluid  text-white-50 footer   wow fadeIn" data-wow-delay="0.1s" style={{backgroundColor:"#341a0e"}}>
            <div className="flex-container py-9 px-9">
                <div className="row g-5">
                    <div className="col-lg-3 col-md-6">
                        <h5 className="text-white mb-4">Get In Touch</h5>
                        <p  className='p2'><i className="fa fa-map-marker-alt me-3"></i>123 Street, New York, USA</p> 
                        <p className='p2'><i className="fa fa-phone-alt me-3"></i>+012 345 67890</p>
                        <p  className='p2'><i className="fa fa-envelope me-3"></i>info@example.com</p>
                        <br/><br/><br/><br/><br/>
                        <div className="d-flex pt-2">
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
     )
}
export default FancySaree;