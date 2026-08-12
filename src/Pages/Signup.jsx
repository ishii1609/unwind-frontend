import { useState } from "react";
import {useNavigate,Link} from 'react-router-dom'
import axios from 'axios'
import API from '../api/axios'
import bg from '../assets/white_flowers.jpg'

const Signup=()=>{
  const [formData, setformData] = useState({
    name:"",
    username:"",
    password:"",
    email:""

  });

const [error, setError] = useState("");
const navigate =useNavigate();

const handleChange=(e)=>{
setformData({...formData,[e.target.name]:e.target.value})//[] dynamic like name email password 
}

 const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await API.post("/auth/register", formData);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
 <div
      className="relative min-h-screen w-full bg-cover bg-center flex items-center justify-center px-6"
      style={{ backgroundImage: `url(${bg})` }}
    >
        <div className="absolute inset-0 bg-white/40" />

      <div className="relative z-10 w-full max-w-sm rounded-3xl bg-white/70 backdrop-blur-md px-8 py-10 shadow-lg">
        <h1 className="font-serif italic text-3xl text-stone-800 text-center mb-1">
          Create your space
        </h1>
        <p className="text-center text-sm text-stone-500 font-light mb-8">
          A calm start begins here
        </p>



      <form onSubmit={handleSubmit} className="flex flex-col gap-4" >
        <input 
         type="text"  
         name='name'
         placeholder="Name"
         value={formData.name}
         onChange={handleChange}
         required
         className="rounded-full bg-white/80 px-5 py-3 text-sm text-stone-700 placeholder-stone-400 outline-none focus:ring-2 focus:ring-stone-300"
           />

           <input 
         type="text"  
         name='username'
         placeholder="Username"
         value={formData.username}
         onChange={handleChange}
         required
          className="rounded-full bg-white/80 px-5 py-3 text-sm text-stone-700 placeholder-stone-400 outline-none focus:ring-2 focus:ring-stone-300" />
           <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="rounded-full bg-white/80 px-5 py-3 text-sm text-stone-700 placeholder-stone-400 outline-none focus:ring-2 focus:ring-stone-300"
        />
                <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          className="rounded-full bg-white/80 px-5 py-3 text-sm text-stone-700 placeholder-stone-400 outline-none focus:ring-2 focus:ring-stone-300"
        />

          {/* to show error on screen jo catch block m kia handleChange
        "Agar error mein koi value hai (khali nahi hai), tabhi ye p tag dikhao jisme error message ho. Agar error khali hai, kuch mat dikhao."
      && truthy check krk krrh hai hm same kaam ternary operator s bhi kr skte h  */}
        
          {error && (
            <p className="text-center text-xs text-red-500">{error}</p>
          )}



     <button type='submit'
       className="mt-2 rounded-full bg-stone-900 py-3 text-sm font-medium text-white hover:bg-stone-700 transition"
      >    
      Sign Up
      </button>
      </form>
        <p className="mt-6 text-center text-sm text-stone-500 font-light">
        Already have an account? <Link to="/login" className="text-shadow-stone-800 underline-offset-4" >Login</Link>
      </p>
    </div>
    </div>
  );
}

export default Signup;
