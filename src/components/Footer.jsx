import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { CiFacebook } from "react-icons/ci";
import { AiFillTwitterCircle } from "react-icons/ai";
import { TiSocialLinkedinCircular } from "react-icons/ti";

export const Footer = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <motion.div
      className="footerContainer"
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container">
        <div className="footerInformation">
          <div className="socialFooter">
            <h1>KASHMIRI CUISINE</h1>
            <p>
              Kashmiri cuisine is a rich tapestry of flavors, history, and cultural pride.
              Rooted in centuries of culinary evolution, it blends influences from Central Asia,
              Persia, and the Indian subcontinent, yet retains a distinct identity shaped by the
              valley’s climate, ingredients, and traditions.
            </p>
            <div className="sIcons">
              <i><CiFacebook /></i>
              <i><AiFillTwitterCircle /></i>
              <i><TiSocialLinkedinCircular /></i>
            </div>
          </div>
          <div className="infoFooter">
            <h1>COMPANY</h1>
            <ul>
              <li>Home</li>
              <li>About us</li>
              <li>Delivery</li>
              <li>Privacy Policy</li>
            </ul>
          </div>
          <div className="touchFooter">
            <h1>GET IN TOUCH</h1>
            <div className="ceinfo">
              <p>+91 7006040427</p>
              <p>kamransidiq169@gmail.com</p>
            </div>
          </div>
        </div>
        <hr />
      </div>
    </motion.div>
  );
};