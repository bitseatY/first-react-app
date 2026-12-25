import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
   faXTwitter,
  faLinkedin,
   faTiktok,
  
} from "@fortawesome/free-brands-svg-icons";
import './Footer.css'

function Footer(){
    return <div className="container">
        <div className="links">
      <a href="#"><FontAwesomeIcon icon={faFacebook}/></a>
       <a href="#"><FontAwesomeIcon icon={faXTwitter}/></a>
       <a href="#"><FontAwesomeIcon icon={faLinkedin}/></a>
        <a href="#"><FontAwesomeIcon icon={faTiktok}/></a>
         <a href="#"><FontAwesomeIcon icon={faInstagram}/></a>
      </div>
     <p>Legacy is optimized for learning and training. Examples might be simplified to improve reading and learning. Tutorials, references, and examples are constantly reviewed to avoid errors, but we cannot warrant full correctness of all content. While using W3Schools, you agree to have read and accepted our terms of use, cookies and privacy policy.

       Copyright 1999-2026 by W3Schools. All Rights Reserved. W3Schools is Powered by W3.CSS.

</p>


    </div>
}
export default Footer;