import { Route, Routes } from "react-router"
import Home from "./pages/Home"
import Header from "./components/Header"
import { ToastContainer } from "react-toastify"
import Products from "./pages/Products"
import Cart from "./pages/Cart"



function App() {
  
  return (
    <>

       <Header/>
       <Routes>
         <Route path="/" element={<Home/>} />
         <Route path="/products"  element={<Products/>} />
         <Route path="/cart" element={<Cart/>} />
       </Routes>
       <ToastContainer position="top-center" />

    </>
  )
}

export default App
