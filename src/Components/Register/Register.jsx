// import React, { useEffect, useState } from 'react'
import Style from "./Register.module.css";
import axios from "axios";
import { useFormik } from "formik";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as yup from "yup";
import { UserContext } from "../../Context/UserContext";
export default function Register() {
let {setuserLogin} = useContext(UserContext);

  let validationSchema = yup.object().shape({
    name: yup
      .string()
      .min(3, "name minlength is 3")
      .max(10, "name maxlength is 10")
      .required("Name is required"),
    email: yup.string().email("email is invalid").required("email is required"),
    phone: yup
      .string()
      .matches(/^01[0125][0-9]{8}$/, "phone must be valid Egyption number")
      .required("Phone is required"),
    password: yup
      .string()
      .matches(
        /^[A-Z][A-Za-z0-9!@#$%^&*]{5,14}$/,
        "password must start with uppercase"
      )
      .required("Password is required"),
    rePassword: yup
      .string()
      .oneOf([yup.ref("password")])
      .required("Password and rePassword must be the same"),
  });

  let navigate = useNavigate();
  const [apiError, setapiError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function handleRegister(formValues) {
    setIsLoading(true);
    axios
      .post(`https://ecommerce.routemisr.com/api/v1/auth/signup`, formValues)
      .then((response) => {
        if(response.data.message === 'success')
        {
          localStorage.setItem('userToken', response.data.token);
        setuserLogin(response.data.token)
      navigate('/login');
      setIsLoading(false);
        console.log(response);
        }
      })
      .catch((apiResponse) => {
        setIsLoading(false);
        setapiError(apiResponse?.response?.data?.message);
      });
    console.log(formValues);
    console.log("Register");
  }

  let formik = useFormik({
    initialValues: {
      name: "",
      phone: "",
      email: "",
      password: "",
      rePassword: "",
    },
    validationSchema: validationSchema,
    onSubmit: handleRegister,
  });

  return (
    <>
      <div className="py-6 max-w-xl mx-auto">
        {apiError ? (
          <div
            className="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-100"
            role="alert"
          >
            <span className="font-medium">{apiError}</span>
          </div>
        ) : null}

        <h2 className="text-3xl text-blue-600 font-bold mb-6">Register Now</h2>

        <form onSubmit={formik.handleSubmit}>
          {/* NAME */}
          <div className="relative z-0 w-full mb-5 group">
            <input
              id="name"
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
              value={formik.values.name}
              name="name"
              type="text"
              className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium focus:outline-none focus:ring-0 focus:border-brand peer"
              placeholder=" "
            />
            <label
              htmlFor="name"
              className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
            >
              Enter Your Name:
            </label>

            {formik.touched.name && formik.errors.name && (
              <p className="text-red-600 text-sm mt-1">{formik.errors.name}</p>
            )}
          </div>

          {/* EMAIL */}
          <div className="relative z-0 w-full mb-5 group">
            <input
              id="email"
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
              value={formik.values.email}
              name="email"
              type="email"
              className="block py-2.5 px-0 w-full text-sm bg-transparent border-0 border-b-2 border-default-medium focus:outline-none focus:ring-0 focus:border-brand peer"
              placeholder=" "
            />
            <label
              htmlFor="email"
              className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
            >
              Enter Your Email:
            </label>

            {formik.touched.email && formik.errors.email && (
              <p className="text-red-600 text-sm mt-1">{formik.errors.email}</p>
            )}
          </div>

          {/* PHONE */}
          <div className="relative z-0 w-full mb-5 group">
            <input
              id="phone"
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
              value={formik.values.phone}
              name="phone"
              type="tel"
              className="block py-2.5 px-0 w-full text-sm bg-transparent border-0 border-b-2 border-default-medium focus:outline-none focus:ring-0 focus:border-brand peer"
              placeholder=" "
            />
            <label
              htmlFor="phone"
              className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
            >
              Enter Your Phone Number:
            </label>

            {formik.touched.phone && formik.errors.phone && (
              <p className="text-red-600 text-sm mt-1">{formik.errors.phone}</p>
            )}
          </div>

          {/* PASSWORD */}
          <div className="relative z-0 w-full mb-5 group">
            <input
              id="password"
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
              value={formik.values.password}
              name="password"
              type="password"
              className="block py-2.5 px-0 w-full text-sm bg-transparent border-0 border-b-2 border-default-medium focus:outline-none focus:ring-0 focus:border-brand peer"
              placeholder=" "
            />
            <label
              htmlFor="password"
              className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
            >
              Enter Your Password:
            </label>

            {formik.touched.password && formik.errors.password && (
              <p className="text-red-600 text-sm mt-1">
                {formik.errors.password}
              </p>
            )}
          </div>

          {/* RE-PASSWORD */}
          <div className="relative z-0 w-full mb-5 group">
            <input
              id="rePassword"
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
              value={formik.values.rePassword}
              name="rePassword"
              type="password"
              className="block py-2.5 px-0 w-full text-sm bg-transparent border-0 border-b-2 border-default-medium focus:outline-none focus:ring-0 focus:border-brand peer"
              placeholder=" "
            />
            <label
              htmlFor="rePassword"
              className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
            >
              Confirm Your Password:
            </label>

            {formik.touched.rePassword && formik.errors.rePassword && (
              <p className="text-red-600 text-sm mt-1">
                {formik.errors.rePassword}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer px-4 py-2.5"
          >
            {isLoading?<i className="fas fa-spinner fa-spin"></i>:'Submit'}
            
            
          </button>
        </form>
      </div>
    </>
  );
}
