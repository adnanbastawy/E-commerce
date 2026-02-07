import Footer from "./Components/Footer/Footer";
import Login from "./Components/Login/Login";
import Register from "./Components/Register/Register";
import Notfound from "./Components/Notfound/Notfound";
import Navbar from "./Components/Navbar/Navbar";
import Cart from "./Components/Cart/Cart";
import Products from "./Components/Products/Products";
import { CounterContextProvider } from "./Context/CounterContext";
// import { useState } from '';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import {ReactQueryDevtools} from '@tanstack/react-query-devtools';
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Components/Layout/Layout";
import Home from "./Components/Home/Home";
import Categories from "./Components/Categories/Categories";
import Brands from "./Components/Brands/Brands";
import { UserContextProvider } from "./Context/UserContext";
import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute";
import ProductDetails from "./Components/ProductDetails/ProductDetails";
let query = new QueryClient();
let x = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      { index: true, element:<ProtectedRoute> <Home /></ProtectedRoute> },
      { path: "categories", element: <ProtectedRoute> <Categories /></ProtectedRoute> },
      { path: "Brands", element: <ProtectedRoute> <Brands /></ProtectedRoute> },
      { path: "footer", element: <ProtectedRoute><Footer /> </ProtectedRoute> },
      { path: "Productdetails/:id/:category", element: <ProtectedRoute><ProductDetails /> </ProtectedRoute> },
      { path: "login", element:<Login />   },
      { path: "register", element: <Register />},
            { path: "Products", element:<ProtectedRoute> <Products /></ProtectedRoute>  },
      { path: "*", element:<ProtectedRoute> <Notfound /> </ProtectedRoute> },
      { path: "navbar", element:<ProtectedRoute> <Navbar /></ProtectedRoute>  },
      { path: "Cart", element:<ProtectedRoute><Cart />  </ProtectedRoute> },
    ],
  },
]);
export default function App() {
  return (
    <>
    <QueryClientProvider client={query}>
    <UserContextProvider>
    <CounterContextProvider>
      <RouterProvider router={x} />
      <ReactQueryDevtools  />
      </CounterContextProvider>
      </UserContextProvider>
      </QueryClientProvider>
    </>
  );
}
