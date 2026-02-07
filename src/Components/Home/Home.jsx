// import React, { useEffect, useState } from 'react'
import Style from "./Home.module.css";
import RecentProducts from "../RecentProducts/RecentProducts";
import { CounterContext } from "../../Context/CounterContext";
import CategoriesSlider from "../CategoriesSlider/CategoriesSlider";




export default function Home() {
  return (
    <>
  
    <CategoriesSlider/>
    <RecentProducts/>
    </>
  );
}
