// src/components/LoginModal.jsx
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Button from "./Button";
import { useNavigate } from "react-router-dom";
import axios from "axios"
import { useRef } from "react";
import { BACKEND_URL } from "../../config";
import toast from "react-hot-toast";

const LoginModal = ({ open, onClose }) => {
  const [role, setRole] = useState("volunteer");
  const [step, setStep] = useState("choose"); // "choose" | "login" | "register"
  const navigate = useNavigate();
  const nameRef = useRef();
  const addressRef = useRef();
  const ageRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();
  
  useEffect(() => {
    if (!open) return;
    const onEsc = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [open, onClose]);

  useEffect(() => {
  if (open) {
    setStep("choose"); // reset to choose when opening modal
    setRole("volunteer"); // optional: reset default role
  }
}, [open]);


  async function userSignUp(){
    const playLoad = {
        name: nameRef.current.value,
        email: emailRef.current.value,
        address: addressRef.current.value,
        password: passwordRef.current.value,
        age: parseInt(ageRef.current.value)
    }
    console.log({playLoad: playLoad});
    
    try{
      let url = "";
      if(role === "adminDashboard"){
        url = `${BACKEND_URL}/admin/signup`;
      }else{
        url = `${BACKEND_URL}/volunteer/signup`;
      }
      const response = await axios.post(url, playLoad);
      console.log(response.data.token);
      if(response.status == 200){
        localStorage.setItem("token", response.data.token)
        toast.success(response.data.message || "Registered successfully");
        if (role === "adminDashboard") {
          navigate("/adminDashboard");
        } else {
          navigate("/");
        }
        onClose();
      }
    }catch(err){
      console.error(err);
        toast.error(err.response?.data?.message || "Signup failed Please Enter Proper Credentials");
      }
      if (role === "adminDashboard") {
        navigate("/adminDashboard");
      } else {
        navigate("/");
      }
    }
    
    async function userSignIn() {
      const playLoad = {
        
        email: emailRef.current.value,
        
        password: passwordRef.current.value
        
      }
      console.log({playLoad: playLoad});

      try{
      let url = "";
      if(role === "adminDashboard"){
        url = `${BACKEND_URL}/admin/signin`;
      }else{
        url = `${BACKEND_URL}/volunteer/signin`;
      }
      const response = await axios.post(url, playLoad);
      console.log(response.data);
      if(response.status == 200){
        localStorage.setItem("token", response.data.token)
        toast.success(response.data.message || "Registered successfully");
        if (role === "adminDashboard") {
          navigate("/adminDashboard");
        } else {
          navigate("/");
        }
        onClose();
      }
    }catch(err){
      console.error(err);
        toast.error(err.response?.data?.message || "Signup failed Please Enter Proper Credentials");
      }
    }
    
    

    

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            role="dialog"
            aria-modal
            className="relative w-full max-w-lg rounded-3xl bg-white/95 dark:bg-gray-800/95 backdrop-blur shadow-2xl overflow-hidden"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
          >
            {/* Close button */}
            <button
              aria-label="Close"
              className="absolute right-3 top-3 rounded-full p-2 bg-white/70 hover:bg-white shadow dark:bg-gray-700"
              onClick={onClose}
            >
              <X className="h-5 w-5" />
            </button>

            {/* Header */}
            <div className="bg-gradient-to-r from-green-600 to-lime-600 text-white px-6 py-5">
              <h3 className="text-xl font-semibold">Welcome!</h3>
              <p className="text-white/90 text-sm mt-1">
                Join our community or log in to continue.
              </p>
            </div>

            <div className="px-6 py-6 space-y-4">
              {step === "choose" && (
                <div className="grid gap-4 text-center">
                  <p className="text-lg font-medium">Do you already have an account?</p>
                  <div className="flex gap-4 justify-center">
                    <Button
                      className="bg-lime-500 text-white hover:bg-lime-600"
                      onClick={() => setStep("login")}
                    >
                      Yes, Login
                    </Button>
                    <Button
                      className="bg-gray-300 text-black hover:bg-gray-400"
                      onClick={() => setStep("register")}
                    >
                      No, Register
                    </Button>
                  </div>
                </div>
              )}
              {/*Please tell me the logic to connet the from end to back end based on clicking volnteer or admin*/}
              {step !== "choose" && (
                <div
                  className="grid gap-3"
                >
                  {step === "register" && (
                    <>
                      <label className="grid gap-1 text-sm">
                        <span className="font-medium">Name</span>
                        <input
                          required
                          ref={nameRef}
                          name="name"
                          className="border rounded-xl px-3 py-2 bg-white dark:bg-gray-700"
                          placeholder="Your name"
                        />
                        
                      </label>
                      <label className="grid gap-1 text-sm">
                        <span className="font-medium">Address</span>
                        <input
                          required
                          ref={addressRef}
                          name="Address"
                          type="text"
                          className="border rounded-xl px-3 py-2 bg-white dark:bg-gray-700"
                          placeholder="Enter the Address"
                        />
                      </label>
                      <label className="grid gap-1 text-sm">
                        <span className="font-medium">Age</span>
                        <input
                          required
                          ref={ageRef}
                          name="age"
                          type="number"
                          className="border rounded-xl px-3 py-2 bg-white dark:bg-gray-700"
                          placeholder="Age"
                        />
                      </label>
                    </>
                  )}
                  <label className="grid gap-1 text-sm">
                    <span className="font-medium">Email</span>
                    <input
                      required
                      ref={emailRef}
                      name="email"
                      type="email"
                      className="border rounded-xl px-3 py-2 bg-white dark:bg-gray-700"
                      placeholder="you@example.com"
                    />
                  </label>
                  <label className="grid gap-1 text-sm">
                    <span className="font-medium">Password</span>
                    <input
                      required
                      ref={passwordRef}
                      name="password"
                      type="password"
                      className="border rounded-xl px-3 py-2 bg-white dark:bg-gray-700"
                      placeholder="••••••••"
                    />
                  </label>

                  <div className="flex items-center gap-4 text-sm mt-1">
                    <span className="font-medium">Register as:</span>
                    <label className="inline-flex items-center gap-2">
                      <input
                        type="radio"
                        name="role"
                        value="volunteer"
                        checked={role === "volunteer"}
                        onChange={() => setRole("volunteer")}
                      />
                      Volunteer
                    </label>
                    <label className="inline-flex items-center gap-2">
                      <input
                        type="radio"
                        name="role"
                        value="adminDashboard"
                        checked={role === "adminDashboard"}
                        onChange={() => setRole("adminDashboard")}
                      />
                      Admin
                    </label>
                  </div>

                  <div className="flex justify-between items-center mt-2">
                    <Button
                      type="button"
                      className="bg-gray-200 text-black hover:bg-gray-300"
                      onClick={() => setStep("choose")}
                    >
                      Back
                    </Button>
                    <Button
                    onClick = {() => {
                      if(step === "login"){
                        userSignIn();  
                      }else {
                        userSignUp();
                      }
                    }}
                    className="bg-lime-500 text-white hover:bg-lime-600">
                      {step === "login" ? "Login" : "Register"}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoginModal;
