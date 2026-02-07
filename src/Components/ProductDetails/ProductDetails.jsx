import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Slider from "react-slick";

export default function ProductDetails() {
  let { id, category } = useParams();
  const [ProductDetails, setProductDetails] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
    var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  function getProductDetails(id) {
    axios
      .get(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
      .then(({ data }) => {
        setProductDetails(data.data);
      })
      .catch(() => {});
  }

  function getRelatedProducts(category) {
    axios
      .get(`https://ecommerce.routemisr.com/api/v1/products`)
      .then(({ data }) => {
        let allProducts = data.data;
        let related = allProducts.filter(
          (product) => product.category.name === category
        );
        setRelatedProducts(related);
        console.log(related);
      })
      .catch(() => {});
  }

  useEffect(() => {
    getProductDetails(id);
    getRelatedProducts(category);
  }, [id, category]);

  return (
    <>
    
      {/* Product Details */}
      <div className="flex flex-wrap items-center px-24">
        <div className="w-1/4">
        <Slider {...settings}>
 {ProductDetails?.images.map((src)=> <img
            className="w-full"
            src={ProductDetails?.imageCover}
            alt={ProductDetails?.title}
          /> )}
    </Slider>
         
        </div>
        <div className="w-3/4 p-6">
          <h1 className="text-lg font-normal text-gray-950">
            {ProductDetails?.title}
          </h1>
          <p className="text-gray-700 font-light mt-4">
            {ProductDetails?.description}
          </p>
          <div className="flex my-4 justify-between items-center">
            <span>{ProductDetails?.price} EGP</span>
            <span>
              {ProductDetails?.ratingsAverage}{' '}
              <i className="fas fa-star text-yellow-300"></i>
            </span>
          </div>
          <button className="btn cursor-pointer">add to cart</button>
        </div>
      </div>

      {/* Related Products */}
      <div className="row">
        {relatedProducts.length > 0 ? (
          relatedProducts.map((product) => (
            <div key={product.id} className="w-1/6">
              <div className="product py-4">
                <Link
                  to={`/Productdetails/${product.id}/${product.category.name}`}
                >
                  <img
                    className="w-full"
                    src={product.imageCover}
                    alt={product.title}
                  />
                  <span className="block font-light mt-2 text-blue-600">
                    {product.category.name}
                  </span>
                  <h3 className="text-lg font-normal text-gray-800 mb-4">
                    {product.title.split(' ').slice(0, 2).join(' ')}
                  </h3>
                  <div className="flex justify-between items-center">
                    <span>{product.price} EGP</span>
                    <span>
                      {product.ratingsAverage}{' '}
                      <i className="fas fa-star text-yellow-300"></i>
                    </span>
                  </div>
                  <button className="btn cursor-pointer">add to cart</button>
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 mt-6">
            لا يوجد منتجات مرتبطة
          </p>
        )}
      </div>
    </>
  );
}
