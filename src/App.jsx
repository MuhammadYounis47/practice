import React, { useState } from "react";

const App = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [users,setUsers] = useState([])

  const [formData,setFormData] = useState({
    name:"",
    email:"",
    password:""
  })

  const handleChange = (e)=>{
const {name,value} = e.target
setFormData((prev)=>({
...prev,
[name]:value,
  }))
  }

  const handleSubmit =(e)=>{
    e.preventDefault()


    if(!isLogin){ 

      const newUser = {
        name:formData.name,
        email:formData.email,
        password:formData.password,

      };
      setUsers([...users,newUser])
      alert("signup sucessfuly please login now!")

      setIsLogin(true)

      setFormData({name:"",email:"",password:""})
      
    }
    else{
      const foundUsers = users.find((user)=>
      user.email===formData.email && user.password === formData.password)
    
      if(foundUsers){
        alert("login sucessful")
    }  
    else{
      alert("invalid credentail")
    }
    }
  }

  return (
    <div className="flex w-full h-screen justify-center items-center bg-gray-300">
      <div className="bg-amber-400 w-80 p-6 rounded-lg shadow-lg">
        
        {/* Toggle Buttons */}
        <div className="flex justify-between">
          <button
            onClick={() => setIsLogin(true)}
            className={`font-semibold px-4 py-2 cursor-pointer rounded transition ${
              isLogin
                ? "bg-indigo-950 text-white"
                : "bg-gray-300 text-black hover:bg-indigo-800 hover:text-white"
            }`}
          >
            Login
          </button>

          <button
            onClick={() => setIsLogin(false)}
            className={`font-semibold px-4 py-2 cursor-pointer rounded transition ${
              !isLogin
                ? "bg-indigo-950 text-white"
                : "bg-gray-300 text-black hover:bg-indigo-800 hover:text-white"
            }`}
          >
            Signup
          </button>
        </div>

        {/* Form Fields */}
        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          {/* Signup ke liye Name field */}
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Name
              </label>
              <input
              name="name"
              value={formData.name}
              onChange={handleChange}
                type="text"
                placeholder="Enter your name"
                className="mt-1 w-full border border-gray-400 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          )}

          {/* Email Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
            name="email"
            value={formData.email}
            onChange={handleChange}
              type="email"
              placeholder="Enter your email"
              className="mt-1 w-full border border-gray-400 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
            name="password"
            value={formData.password}
            onChange={handleChange}
              type="password"
              placeholder="Enter your password"
              className="mt-1 w-full border border-gray-400 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Submit Button */}
          <button className="w-full bg-indigo-950 text-white font-mono py-2 rounded-lg hover:bg-indigo-800 transition cursor-pointer">
            {isLogin ? "Login" : "Signup"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default App;
