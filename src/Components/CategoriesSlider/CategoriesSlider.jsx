import axios from "axios";
import React, { useEffect, useState } from "react";
import Slider from "react-slick";

export default function CategoriesSlider() {
    const [isLoading, setIsLoading] = useState(false);
  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 8,
    slidesToScroll: 4,
    autoplay: true,
    autoplaySpeed: 2000,
  };
  const [categories, setCategories] = useState([]);

  function splitCamelCase(text) {
  return text.replace(/([a-z])([A-Z])/g, '$1 $2').split(' ');
}

  function getCategories() {
     setIsLoading(true); // ✅ بداية التحميل
    axios
      .get("https://ecommerce.routemisr.com/api/v1/categories")
      .then(({ data }) => {
        setCategories(data.data);
        setIsLoading(false); // ✅ انتهاء التحميل
      })
      .catch((error) => {
        console.log(error);
        setIsLoading(false); // ✅ حتى لو فيه خطأ
      });
  }
  useEffect(() => {
    getCategories();
  }, []);
if (isLoading) {
    return  <div className="flex justify-center items-center h-screen">
        <i className="fa-solid fa-spinner fa-spin text-4xl text-black"></i>
      </div> }

  return (
    <>
   
<div className="py-5 px-24 ">
   <h2 className="py-4 text-xl font-light text-gray-800">Shop Popular Categories</h2>
        <Slider {...settings}>
        {categories.map((category) => (
          <div key={category.id} className="px-2">
            <img className="w-full category-img " src={category.image} alt={category.name} />
            <h3 className="text-center">
  {splitCamelCase(category.name).map((word, i) => (
    <span key={i} className="block">{word}</span>
  ))}
</h3>
            {/* <h3 className="text-center ">{category.name}</h3> */}
          </div>
        ))}
      </Slider>
</div>
    </>
  );
}
