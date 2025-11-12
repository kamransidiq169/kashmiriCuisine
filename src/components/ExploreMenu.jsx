// import { motion } from "framer-motion";
// import { useInView } from "react-intersection-observer";

// export const ExploreMenu = () => {
//   const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

//   const dishAnimation = {
//     hidden: { opacity: 0, scale: 0.8 },
//     visible: { opacity: 1, scale: 1 },
//   };

//   return (
//     <div className="exploreContainer">
//       <div className="container">
//         <motion.div
//           className="exploreInformation"
//           ref={ref}
//           initial={{ opacity: 0, y: 60 }}
//           animate={inView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.8, ease: "easeOut" }}
//         >
//           <h1>Explore our menu</h1>
//           <p>
//             Choose from a diverse menu featuring a delectable array of dishes.
//             Our mission is to satisfy your cravings and elevate your dining
//             experience, one delicious meal at a time.
//           </p>

//           <div className="exploreMenuImages">
//             {[
//               { src: "/ristag.jpg", label: "Rista" },
//               { src: "/kabab.jpg", label: "Kebab" },
//               { src: "/chicken.jpg", label: "Chicken" },
//               { src: "/dhani phol.jpg", label: "Dhani Phol" },
//               { src: "/tabakh maaz.jpg", label: "Tabakh Maaz" },
//               { src: "/shami kabab.jpg", label: "Shami Kebab" },
//               { src: "/goshtab.webp", label: "Goshtaba" },
//             ].map((item, index) => (
//               <motion.div
//                 key={index}
//                 className="dishImage"
//                 variants={dishAnimation}
//                 initial="hidden"
//                 whileInView="visible"
//                 viewport={{ once: true, amount: 0.3 }}
//                 transition={{ duration: 0.6, delay: index * 0.1 }}
//               >
//                 <img src={item.src} alt={item.label} className="wazwaanDishes" />
//                 <p>{item.label}</p>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>
//       </div>
//     </div>
//   );
// };