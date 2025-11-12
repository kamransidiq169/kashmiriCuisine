import { useContext, useState } from "react";
import { CiSearch } from "react-icons/ci";
import { IoIosCart } from "react-icons/io";
import { NavLink } from "react-router-dom";
import { StoreContext } from "../Context/StoreContext";
import { motion } from "framer-motion";
import { RxHamburgerMenu } from "react-icons/rx";

export const Navbar = ({ setShowLogin }) => {
  const [showIcon,setShowIcon]=useState(false)
const [searchQuery, setSearchQuery] = useState("");
  const { cartItems } = useContext(StoreContext);
  const totalQuantity = Object.values(cartItems)
    .filter(qty => typeof qty === "number" && qty > 0)
    .reduce((acc, curr) => acc + curr, 0);

const handleClickButton=()=>{
  setShowIcon(!showIcon)
}

  return (
    <motion.nav
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container">
        <div className="navbarContainer">
          <div className="logo">
            <NavLink to="/"><h1>Kashmiri Cuisine</h1></NavLink>
          </div>
          <ul className={showIcon?"menu-mobile":"lists"}>
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="menu">Menu</NavLink></li>
            {/* <li><NavLink to="mobile">Mobile-app</NavLink></li> */}
            <li><NavLink to="contact">Contact us</NavLink></li>
          </ul>

          <div className="searchAddSign">
            {/* <p className="icon">
              <CiSearch />
            </p> */}
            <p className="icon cartIconWrapper">
              <NavLink to="/cart" style={{ color: "gray", position: "relative" }}>
                {totalQuantity === 0 ? (
                  <IoIosCart/>
                ) : (
                  <>
                    <IoIosCart className="dot" />
                    <span className="cartBadge">{totalQuantity}</span>
                  </>
                )}
              </NavLink>
            </p>
            <button className="signIn" onClick={() => setShowLogin(true)}>sign in</button>
            <div className="hamburger">
              <button onClick={handleClickButton} className="menu-icon"><RxHamburgerMenu/></button>
            </div>
          </div>
          
        </div>
      </div>
    </motion.nav>
  );
};