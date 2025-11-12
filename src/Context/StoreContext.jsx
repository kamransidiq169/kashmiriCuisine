import { createContext, useEffect, useState } from "react";
import {wazwaanDishes} from "../assets/dishes/Dishes"
import { useMemo } from "react";
export const StoreContext=createContext()

export const StoreContextProvider=({children})=>{
    // In StoreContext.js
 const [cartItems, setCartItems] = useState(() => {
  const savedCart = localStorage.getItem("cart");
  return savedCart ? JSON.parse(savedCart) : {};
});

useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cartItems));
}, [cartItems]);

   
    const addtoCart=(itemId)=>{
        if(!cartItems[itemId]){
            setCartItems((prev)=>({...prev,[itemId]:1}))
        }else{
            setCartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}))
        }
    }
    const removeFromCart=(itemId)=>{
        setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
    }

    let  grandTotal = wazwaanDishes.reduce((acc, item) => {
    const quantity = cartItems[item.id];
    if (quantity > 0) {
      return acc + item.price * quantity;
    }
    return acc;
  }, 0);


const contextValue = useMemo(() => ({
  wazwaanDishes,
  cartItems,
  addtoCart,
  removeFromCart,
  grandTotal,
}), [cartItems]);
    return (
        <StoreContext.Provider value={contextValue}>{children}</StoreContext.Provider>
    )
}

// import { useMemo } from "react";
// import { createContext, useEffect, useState } from "react";
// import {wazwaanDishes} from "../assets/dishes/Dishes"

// export const StoreContext = createContext();

// export const StoreContextProvider = ({ children }) => {
//   const [cartItems, setCartItems] = useState({});

//   const addtoCart = (itemId) => {
//     setCartItems((prev) => ({
//       ...prev,
//       [itemId]: prev[itemId] ? prev[itemId] + 1 : 1
//     }));
//   };

//   const removeFromCart = (itemId) => {
//     setCartItems((prev) => ({
//       ...prev,
//       [itemId]: Math.max((prev[itemId] || 1) - 1, 0)
//     }));
//   };

//   useEffect(() => {
//     console.log(cartItems);
//   }, [cartItems]);



// const contextValue = useMemo(() => ({
//   wazwaanDishes,
//   cartItems,
//   addtoCart,
//   removeFromCart,
// }), [cartItems]);

//   return (
//     <StoreContext.Provider value={contextValue}>
//       {children}
//     </StoreContext.Provider>
//   );
// };
