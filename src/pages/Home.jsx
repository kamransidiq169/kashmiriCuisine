
// import { ExploreMenu } from "../components/ExploreMenu"
import { FoodDisplay } from "../Context/FoodDisplay"
import { StoreContextProvider } from "../Context/StoreContext"
import { HeroSection } from "./HeroSection"
import { MobileApp } from "../components/MobileApp/MobileApp"
import { Cart } from "../components/Cart/Cart"



export const Home = () => {

   return (<>

      <HeroSection />
      {/* <ExploreMenu /> */}
       <FoodDisplay />
      <MobileApp />
   </>)
}