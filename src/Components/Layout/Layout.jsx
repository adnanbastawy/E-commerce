import React from 'react'
import Style from "./Layout.module.css"
import { Outlet } from 'react-router-dom';
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
export default function Layout() {




  return(
   <>


<div className="container mx-auto lg:my-6 lg:py-14 m-0">
  <Navbar />
<Outlet></Outlet>

</div>

<Footer/>
  </>
  )
}
