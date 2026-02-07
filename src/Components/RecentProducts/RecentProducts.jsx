import React, { useEffect , useState} from "react";
import axios from "axios";
import Style from "./RecentProducts.module.css";
import { Link } from "react-router-dom";
// import { useQuery } from "@tanstack/react-query";

export default function RecentProducts() {
const [recentProducts, setRecentProducts] = useState([]);

  function getRecentProducts() {
    axios
      .get("https://ecommerce.routemisr.com/api/v1/products")
      .then(({ data }) => {
        setRecentProducts(data.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  useEffect(() => {
    getRecentProducts();
  }, []);

return (
  <div className="grid lg:grid-cols-6 md:grid-cols-4 sm:grid-cols-2 gap-5 p-6">
    {recentProducts.map((product) => (
      <div
        key={product.id}
        className="group overflow-hidden relative text-start shadow p-4"
      >
        <Link to={`/productDetails/${product.id}/${product.category.name}`}>
          <img
            className="w-full mb-2"
            src={product.imageCover}
            alt={product.title}
          />

          <h3 className="text-emerald-500 text-sm">
            {product.category.name}
          </h3>

          <h2 className="text-gray-800 font-medium text-base mb-2">
            {product.title.split(" ").slice(0, 2).join(" ")}
          </h2>

          <div className="flex justify-between items-center text-sm">
            {product.priceAfterDiscount ? (
              <div>
                <span className="line-through text-red-500">
                  {product.price}
                </span>{" "}
                EGP
                <span className="ml-2 text-green-600">
                  {product.priceAfterDiscount} EGP
                </span>
              </div>
            ) : (
              <span>{product.price} EGP</span>
            )}

            <span>
              {product.ratingsAverage}
              <i className="fas fa-star text-yellow-300 ml-1"></i>
            </span>
          </div>

          <button className="btn cursor-pointer mt-3 w-full">
            add to cart
          </button>
        </Link>
      </div>
    ))}
  </div>
);
}