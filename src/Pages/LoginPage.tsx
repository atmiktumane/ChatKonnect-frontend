import { Button, PasswordInput, TextInput } from "@mantine/core";
import { useEffect, useState } from "react";
import { MdLockOutline, MdOutlineAlternateEmail } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { loginFormValidation } from "../Utils/FormValidation";
import { setLoading } from "../ReduxStore/Slices/loadingSlice";
import { successNotification } from "../Utils/NotificationService";
import {
  getLocalStorageItem,
  setLocalStorageItem,
} from "../Utils/LocalStorage";
import { loginAPI } from "../Services/UserService";
import { Loader } from "../Components/Loader";

export const LoginPage = () => {
  // Initial values of Login form inputs
  const form = {
    email: "",
    password: "",
  };

  // State to manage : data in input fields
  const [loginData, setLoginData] = useState<{ [key: string]: string }>(form);

  // State to manage : validation errors in input fields
  const [formError, setFormError] = useState<{ [key: string]: string }>(form);

  // State : To manage loader
  const isLoading = useSelector((state: any) => state.loading.isLoading);

  const dispatch = useDispatch();

  const navigate = useNavigate();

  // Handle Data function -> save data onChange of input fields
  const onChangeHandleData = (e: any) => {
    // Input fields
    const { name, value } = e.target;

    setLoginData({ ...loginData, [name]: value });

    // Validation Error checks
    setFormError({ ...formError, [name]: loginFormValidation(name, value) });
  };

  // Login Form Submit
  const submitLoginForm = async (e: any) => {
    e.preventDefault();

    // Check input validation onSubmit
    let valid = true;
    let newFormError: { [key: string]: string } = {};

    for (let key in loginData) {
      // console.log(key, " -- ", loginData[key]);
      newFormError[key] = loginFormValidation(key, loginData[key]);

      // if any input field is having validation error, then set valid = false
      if (newFormError[key]) valid = false;
    }

    // Set validation input error
    setFormError(newFormError);

    // Validation failed, Don't proceed further
    if (valid === false) return;

    // Show Loader while API Calling
    dispatch(setLoading(true));

    try {
      const response = await loginAPI(loginData);

      // console.log("Login success data : ", response);

      // Save data in Local Storage
      setLocalStorageItem("user", response);

      // Hide Loader
      dispatch(setLoading(false));

      // Show Success Notification
      successNotification("Success", "Login Successfull");

      // Navigate to Chat Page
      navigate("/chats");
    } catch (error: any) {
      // Hide Loader
      dispatch(setLoading(false));
    }
  };

  // On PageLoad - if user is already loggedin, navigate directly to chats page
  useEffect(() => {
    const user = getLocalStorageItem("user");

    if (user) {
      navigate("/chats");
    }
  }, []);

  return (
    <>
      <div className="w-[100vw] h-[100vh] flex bg-slate-100">
        {/* Left */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-10 md:px-20 gap-3">
          {/* Logo - Show only in Mobile + Tab Responsive view */}
          <div className="flex lg:hidden items-center justify-center gap-4 mb-3">
            <p className="text-2xl md:text-5xl font-bold bg-gradient-to-r from-emerald-500 to-slate-200 bg-clip-text text-transparent">
              Chat Konnect
            </p>
          </div>

          <h6 className="text-md font-semibold text-center md:text-start">
            Signup
          </h6>

          {/* Email Input */}
          <TextInput
            leftSection={<MdOutlineAlternateEmail />}
            withAsterisk
            name="email"
            label="Email"
            placeholder="Your email"
            value={loginData.email}
            onChange={onChangeHandleData}
            error={formError.email}
          />

          {/* Password Input */}
          <PasswordInput
            withAsterisk
            name="password"
            leftSection={<MdLockOutline />}
            label="Password"
            placeholder="Password"
            value={loginData.password}
            onChange={onChangeHandleData}
            error={formError.password}
          />

          {/* Login Button */}
          <Button
            onClick={submitLoginForm}
            variant="filled"
            classNames={{
              root: "!bg-emerald-800 hover:!bg-emerald-900",
            }}
          >
            Login
          </Button>

          {/* Signup  */}
          <p className="text-center">
            Don't have an account ?{" "}
            <Link
              to="/signup"
              className="font-semibold text-emerald-800 hover:underline"
            >
              Signup
            </Link>
          </p>
        </div>

        {/* Right */}
        <div className="w-1/2 h-full hidden lg:flex lg:flex-col items-center justify-center gap-3 bg-emerald-900">
          {/* Logo */}
          <div className="flex items-center gap-6">
            <p className="text-5xl mb-10 font-semibold bg-gradient-to-r from-emerald-500 to-slate-200 bg-clip-text text-transparent">
              Chat Konnect
            </p>
          </div>

          {/* Description */}
          <p className="text-3xl font-semibold text-white px-10 text-center">
            Welcome Back!
          </p>
          <p className="text-lg font-semibold text-white px-10 text-center">
            Login to stay connected with your friends and family.
          </p>
        </div>
      </div>

      {/* Loader */}
      <Loader isLoading={isLoading} />
    </>
  );
};
