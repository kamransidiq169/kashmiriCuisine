import { useContext } from "react";
import { StoreContext } from "../Context/StoreContext";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion"; // ✅ Import motion

export const PaymentPage = () => {
  const { grandTotal } = useContext(StoreContext);

  return (
    <motion.div
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="paymentContainer"
    >
      <div className="container">
        <div className="deliveryTotal">
          <div className="deliveryInformation">
            <h2>Delivery Information</h2>
            <div className="firstLast">
              <input type="text" placeholder="First name" required autoComplete="off" />
              <input type="text" placeholder="Last name" required autoComplete="off" />
            </div>
            <input type="email" placeholder="Email Address" required autoComplete="off" />
            <input type="text" placeholder="Street" required autoComplete="off" />
            <div className="cszc">
              <input type="text" placeholder="City" required autoComplete="off" />
              <input type="text" placeholder="State" required autoComplete="off" />
              <input type="text" placeholder="Zip code" required autoComplete="off" />
              <input type="text" placeholder="Country" required autoComplete="off" />
            </div>
            <input type="text" placeholder="Phone" required autoComplete="off" />
          </div>

          <div className="subtotal">
            <h1>Cart Totals</h1>
            <p>Subtotal <span>₹{grandTotal}</span></p>
            <p>Delivery Fee <span>₹{grandTotal === 0 ? 0 : 2}</span></p>
            <hr />
            <h3>Total <span>₹{grandTotal === 0 ? 0 : grandTotal + 2}</span></h3>
            <button>PROCEED TO PAYMENT</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};