import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { NavLink } from "react-router-dom";

export const HeroSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <div className="homeContainer">
      <div className="container">
        <div className="heroImage">
          <motion.div
            className="heroInformation"
            ref={ref}
            initial={{ opacity: 0, y: 60 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1>Order your favourite food here</h1>
            <p>
              Choose from a diverse menu featuring a delectable array of dishes
              crafted with the finest ingredients and culinary expertise. Our
              mission is to satisfy your cravings and elevate your dining
              experience, one delicious meal at a time.
            </p>
            <button className="viewMenu"><NavLink to="/menu">View Menu</NavLink></button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};