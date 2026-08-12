import { useState } from "react";
import {useNavigate,Link} from 'react-router-dom'
import axios from 'axios'
import API from '../api/axios'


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
    <div>
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit} >
        <input 
         type="text"  
         name='name'
         placeholder="Name"
         value={formData.name}
         onChange={handleChange}
         required
           />

           <input 
         type="text"  
         name='username'
         placeholder="Username"
         value={formData.username}
         onChange={handleChange}
         required
           />
           <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
                <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

          {/* to show error on screen jo catch block m kia handleChange
        "Agar error mein koi value hai (khali nahi hai), tabhi ye p tag dikhao jisme error message ho. Agar error khali hai, kuch mat dikhao."
      && truthy check krk krrh hai hm same kaam ternary operator s bhi kr skte h  */}
         {error && <p style={{ color: "red" }}>{error}</p>}


     <button type='submit'>Sign Up</button>
      </form>
       <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}

export default Signup;
