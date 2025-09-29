import f1 from './image/f1.jpg';
import f2 from './image/f2.jpg';
import f3 from './image/f3.jpg';
import f4 from './image/f4.jpg';
import f5 from './image/f5.jpg';
import f6 from './image/f6.jpg';

const Contact = () => {
  return (
   <div>
    <section >
    <h2 className="text-center mb-4">Contact Us for Your Saree Needs</h2>
    <div className="row justify-content-center">
      <div className="col-md-8 col-lg-6">
        <form action="your-backend-script.php" method="POST">
         
          <div className="mb-3">
            <label for="name" className="form-label">Your Name</label>
            <input type="text" className="form-control" id="name" name="name" required />
          </div>

          
          <div className="mb-3">
            <label for="email" className="form-label">Your Email</label>
            <input type="email" className="form-control" id="email" name="email" required/>
          </div>

          <div className="mb-3">
            <label for="subject" className="form-label">Subject</label>
            <input type="text" className="form-control" id="subject" name="subject" required/>
          </div>

      
          <div className="mb-3">
            <label for="message" className="form-label">Message</label>
            <textarea className="form-control" id="message" name="message" rows="4" required></textarea>
          </div>

         
          <div className="mb-3">
            <label for="phone" className="form-label">Your Phone Number (Optional)</label>
            <input type="tel" className="form-control" id="phone" name="phone"/>
          </div>

         
          <div className="d-grid">
            <button type="submit" className="btn btn-primary">Send Message</button>
          </div>
        </form>
      </div>
    </div>
  </section>

<br/>
{/* {footer content} */}
 <div className="container-fluid  text-white-50 footer   wow fadeIn" data-wow-delay="0.1s" style={{backgroundColor:"#341a0e"}}>
            <div className="flex-container py-9 px-9">
                <div className="row g-5">
                    <div className="col-lg-3 col-md-6">
                        <h5 className="text-white mb-4">Get In Touch</h5>
                        <p className='p2'><i className="fa fa-map-marker-alt me-3"></i>123 Street, New York, USA</p> 
                        <p className='p2'><i className="fa fa-phone-alt me-3"></i>+012 345 67890</p>
                        <p className='p2'><i className="fa fa-envelope me-3"></i>info@example.com</p>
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
                    <div className="col-lg-3 col-md-6">
                        <h5 className="text-white mb-4">Photo Gallery</h5>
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

export default Contact;
