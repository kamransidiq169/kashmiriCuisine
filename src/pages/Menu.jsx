import { useContext } from "react";
import { StoreContext } from "../Context/StoreContext";
import { FaStar, FaRegStar } from "react-icons/fa";
import { MdAdd } from "react-icons/md";
import { GrFormSubtract } from "react-icons/gr";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export const Menu=()=>{

  const { wazwaanDishes, cartItems, addtoCart, removeFromCart } = useContext(StoreContext);

  return (
    <div className="menuContainer">
        <div className="container">
      <div className="topDishes">
        <h2>The Essence of Kashmiri Cuisine Begins Here</h2>
      </div>
      <div className="wazwaanContainer">
        {wazwaanDishes.map((curElem, index) => {
          const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

          return (
            <motion.div
              className="wazwaanInformation"
              key={index}
              ref={ref}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <img src={curElem.image} alt="" />
              {!cartItems[curElem.id] ? (
                <i className="add" onClick={() => addtoCart(curElem.id)}><MdAdd /></i>
              ) : (
                <div className="foodItemCounter">
                  <i className="sub" onClick={() => removeFromCart(curElem.id)}><GrFormSubtract /></i>
                  <p>{cartItems[curElem.id]}</p>
                  <i className="cadd" onClick={() => addtoCart(curElem.id)}><MdAdd /></i>
                </div>
              )}
              <div className="priceRating">
                <p>₹ {curElem.price}</p>
                <div className="starRating">
                  <i className="yellow"><FaStar /></i>
                  <i className="yellow"><FaStar /></i>
                  <i className="yellow"><FaStar /></i>
                  <i className="yellow"><FaStar /></i>
                  <i className="white"><FaRegStar /></i>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
    </div>
  );
};
