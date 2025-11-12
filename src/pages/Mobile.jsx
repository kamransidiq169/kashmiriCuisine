// export const Mobile=()=>{
//     return 
// }
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export const Mobile = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <div className="mobilep">
        <div className="MobileContainer">
      <div className="Container">
        <motion.div
          className="mobileInformation"
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2>For Better Experience Download Kashmiri Cuisine App</h2>
          <div className="mobileImages">
            <motion.img
              src="./googleplay.png"
              alt="google play"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
              viewport={{ once: true }}
            />
            <motion.img
              src="./appstore.png"
              alt="app store"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
              viewport={{ once: true }}
            />
          </div>
        </motion.div>
      </div>
    </div>
    </div>
  );
};