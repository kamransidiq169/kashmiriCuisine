import { useContext } from "react";
import { StoreContext } from "../../Context/StoreContext";
import { RxCross2 } from "react-icons/rx";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion"; // ✅ Import motion

export const Cart = () => {
  const { wazwaanDishes, cartItems, removeFromCart, grandTotal } = useContext(StoreContext);

  return (
    <motion.div
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="cartContainer"
    >
      <div className="container">
        <div className="cartInformation">
          <p>Items</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>

        <div className="cart-item">
          {wazwaanDishes.map((curElem) => {
            const quantity = cartItems[curElem.id];
            if (quantity > 0) {
              const total = curElem.price * quantity;
              return (
                <section className="cs" key={curElem.id}>
                  <div className="cartInside">
                    <p>
                      <img src={curElem.image} alt="image" className="image"/>
                      {curElem.name}
                    </p>
                    <p className="price">₹{curElem.price}</p>
                    <p className="quantity">{quantity}</p>
                    <p className="total">₹{total}</p>
                    <p className="crossIcon" onClick={() => removeFromCart(curElem.id)}>
                      <RxCross2 />
                    </p>
                  </div>
                  <hr />
                </section>
              );
            } else {
              return null;
            }
          })}

          <div className="cartTotal">
            <div className="subtotal">
              <h1>Cart Totals</h1>
              <p>Subtotal <span>₹{grandTotal}</span></p>
              <p>Delivery Fee <span>₹{grandTotal === 0 ? 0 : 2}</span></p>
              <hr />
              <h3>Total <span>₹{grandTotal === 0 ? 0 : grandTotal + 2}</span></h3>
              <NavLink to="/paymentpage">
                <button>PROCEED TO CHECKOUT</button>
              </NavLink>
            </div>

            <div className="promoCode">
              <p>If you have a promo code, Enter it here</p>
              <div className="promoSubmit">
                <input type="text" placeholder="Enter the promo code" />
                <button>Submit</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};