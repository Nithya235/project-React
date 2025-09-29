import b1 from './image/b1.webp';
import b2 from './image/b2.webp';
import b3 from './image/b3.webp';
import sd1 from './image/sd1.webp';

import f1 from './image/f1.jpg';
import f2 from './image/f2.jpg';
import f3 from './image/f3.jpg';
import f4 from './image/f4.jpg';
import f5 from './image/f5.jpg';
import f6 from './image/f6.jpg';


const Blog=()=>{
    return (
        <div>
            <div >
            <br/> <br/>
            <img className='f3'   src={b1} alt='' width={"25%"} height={"25%"}/>
            <p>
on May 15, 2024 <br/>
<big><b>Saree Styling 101: Tips and Tricks for Creating Effortlessly Chic Looks</b></big><br/><br/>
Saree, the epitome of elegance and grace, holds a special place in every Indian woman's wardrobe. Its timeless appe... <br/>Continue Reading.... </p>

<img src={b2} className='f3' alt='' width={"25%"} height={"25%"} />
<p>on May 15, 2024
<big> <b>Unveiling the Elegance: A Guide to Different Types of Sarees</b></big> <br/> <br/>
Saree, the quintessential Indian garment, holds a timeless allure that transcends generations and borders. With its... <br/>Continue Reading....,</p>

<br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/> <br/>

<img className='f3' src={b3} alt=''width={"25%"} height={"20%"}/>
<p>on May 15, 2024 <br/>
<big><b>Empowering Women Through Fashion: Celebrating Diversity and Inclusivity</b></big><br/><br/>
In the ever-evolving landscape of fashion, there's a growing recognition of its power to transcend mere aesthetics ... <br/>
Continue Reading.... </p>

<img className='f3' src={sd1} alt='' width={"25%"} height={"390px"}/>
<p>on Oct 23, 2024 <br/>
<big><b>5 Reasons Why Pure Kanchipuram Silk Sarees Are the Ultimate Wedding Attire</b></big> <br/><br/>
Weddings are the perfect occasion to showcase timeless elegance,  few fabrics   luxury as per...<br/>
Continue Reading..... </p>

<br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/>

 {/* ✅ Marquee Section */}
      <div className="marquee-container">
        <div className="marquee-content">
          Free shipping across India | International Shipping Available |
          Free Shipping | International Free Shipping Available |
          Free Shipping across India
        </div>
      </div>
<br/>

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
</div>


    );

}
export default Blog;