import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faFacebookF,
    faInstagram,
    faWhatsapp,
    faYoutube,
    faXTwitter,
} from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
    return (
        <div className="last" id='footer'>
            <div className="footer">
                <div className="footer-left">
                    <h2>Tour Packages.</h2>
                    <h4>Since 2026</h4>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat, provident natus hic itaque tenetur velit deleniti id autem quidem delectus. Consequatur blanditiis dolor qui voluptatum alias id temporibus neque accusamus?</p>
                </div>
                <div className="footer-center">
                    <h2>Social media</h2>
                    <div className="social-icons">
                        <FontAwesomeIcon icon={faFacebookF} /><p>Facebook</p>
                        <FontAwesomeIcon icon={faInstagram} /><p>Instagram</p>
                        <FontAwesomeIcon icon={faWhatsapp} /><p>Whatsapp</p>
                        <FontAwesomeIcon icon={faYoutube} /><p>Youtube</p>
                        <FontAwesomeIcon icon={faXTwitter} /><p>Twitter</p>
                    </div>
                </div>
                <div className="footer-right">
                    <h2>Contact us</h2>
                    <p>Email:tourpackages22026@gmail.com</p>
                    <p>Phone:+91 8072789714</p>
                    <p>Address:25/10R,Near Lulu mall,Cherthala Road,Kochi,Kerala</p>
                </div>
            </div>
            <div className="copy">
                <h4>© 2026 Tourpackages. All Rights Reserved.</h4>
            </div>
        </div>
    )
}

export default Footer