import "./App.css"
import {createBrowserRouter, RouterProvider} from "react-router-dom"
import { Home } from "./pages/Home"
import { Menu } from "./pages/Menu"
import { Mobile } from "./pages/Mobile"
import { Contact } from "./pages/Contact"
import { AppLayout } from "./components/AppLayout"
import { StoreContextProvider } from "./Context/StoreContext"
import { Cart } from "./components/Cart/Cart"
import { PaymentPage } from "./pages/PaymentPage"
const App=()=>{
  const router=createBrowserRouter([
 {
  path:"/",
  element:<AppLayout/>,
  children:[
    {path:"/",
      element:<Home/>
    },
    {path:"menu",
      element:<Menu/>
    },
    {path:"mobile",
      element:<Mobile/>
    },
    {path:"contact",
      element:<Contact/>
    },
    {path:"cart",
      element:<Cart/>
    },
    {path:"paymentpage",
      element:<PaymentPage/>
    },
  ]
 }
  ])

  return (
    <StoreContextProvider>
      <RouterProvider router={router} />
    </StoreContextProvider>
  );
};
export default App