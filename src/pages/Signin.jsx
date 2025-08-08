import { useState } from 'react'
import { useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { BsGithub } from "react-icons/bs";
import chef from "../assets/chef.png";

const Login = ({onLogin}) => {
  const [formData,setFormData] = useState({email:'',password:''})
  const navigate = useNavigate()

  const handleChange = (e) => {
    const {name,value} = e.target;
    setFormData({...formData,[name]:value})
  }

  const onHandleLogin = (e) => {
    e.preventDefault()
    const existingUsers = JSON.parse(localStorage.getItem('users')) || []
    const validUser = existingUsers.find(
      (user) => user.email === formData.email && user.password === formData.password
      )
      if(validUser){
        onLogin()
        alert('Login successful!')
        localStorage.setItem('currentUser', JSON.stringify(validUser));
        navigate('/home')
      }else{
        alert('Invalid credentials. Please Try Again')
      }
  }
  return (
    <section className="w-full h-auto ">
      <div className="container md:py-10 h-full">
        <div className="flex justify-center items-center flex-wrap h-full g-3 text-gray-800">
          <div className="hidden md:w-8/12 lg:w-6/12 mb-12 md:mb-0 md:flex ">
            <div className="group">
              <img
                src={chef}
                className="w-96 cursor-pointer transition-transform duration-500 hover:rotate-[-10deg] hover:scale-105"
                alt="logo-login"
              />
            </div>
          </div>
          <div className="w-full md:w-[30rem]">
            <div className="flex items-center justify-center gap-5 text-center">
              {/* GitHub Button */}
              <div
                className="flex items-center w-36 h-10 bg-white justify-center rounded text-headingColor px-5 cursor-pointer shadow-sm 
                          hover:bg-slate-100 transition-transform duration-200 hover:scale-105"
              >
                <BsGithub className="text-xl w-5 mr-1" />
                <span>Github</span>
              </div>

              {/* Google Button */}
              <div
                className="flex items-center w-36 h-10 bg-white justify-center rounded text-headingColor px-5 cursor-pointer shadow-sm 
                          hover:bg-slate-100 transition-transform duration-200 hover:scale-105"
              >
                <FcGoogle className="text-xl w-5 mr-1" />
                <span>Google</span>
              </div>
            </div>

            <form className="p-2" onSubmit={onHandleLogin}> 
              <div className="flex items-center my-4 before:flex-1 before:border-t before:border-gray-300 before:mt-0.5 after:flex-1 after:border-t after:border-gray-300 after:mt-0.5">
                <p className="text-center text-textColor text-sm font-semibold mx-4 mb-0">
                  OR
                </p>
              </div>
              <div className="mb-6">
                <input
                  type='email'
                  name='email'
                  placeholder='email'
                  value={FormData.email}
                  onChange={handleChange}
                  required
                  className="text-sm w-full px-4 py-2 border border-solid border-gray-300 rounded"
                    />
              </div>

              <div className="mb-6">
                <input
                  type='password'
                  name='password'
                  placeholder='password'
                  value={FormData.password}
                  onChange={handleChange}
                  required
                  className="text-sm w-full px-4 py-2 border border-solid border-gray-300 rounded mt-4"
                />
              </div>

              <div className="flex justify-between items-center mb-6">
                <a
                  href="/#"
                  className="text-orange-600 hover:text-orange-700 focus:text-orange-700 active:text-orange-800 duration-200 transition ease-in-out"
                >
                  Forgot password?
                </a>
              </div>

              <div className="text-center md:text-left">
                <button
                  className="cursor-pointer flex items-center justify-center px-7 py-3 bg-gradient-to-br from-orange-400 to-orange-500 text-white font-medium text-sm leading-snug uppercase rounded shadow-md hover:bg-orange-600 hover:shadow-lg focus:bg-orange-600 focus:shadow-lg focus:outline-none focus:ring-0 active:bg-blue-800 active:shadow-lg transition duration-150 ease-in-out w-full"
                  type="submit"
                >
                  Login
                </button>
              </div>
            </form>
            
            <div className="flex items-center my-4 before:flex-1 before:border-t before:border-gray-300 before:mt-0.5 after:flex-1 after:border-t after:border-gray-300 after:mt-0.5">
              <p className='text-center text-sm text-textColor font-semibold mx-4 mb-0'>Don't have an account? 
                <span  className="cursor-pointer flex items-center justify-center px-7 py-3 bg-gradient-to-br from-orange-400 to-orange-500 text-white font-medium text-sm leading-snug uppercase rounded shadow-md hover:bg-orange-600 hover:shadow-lg focus:bg-orange-600 focus:shadow-lg focus:outline-none focus:ring-0 active:bg-blue-800 active:shadow-lg transition duration-150 ease-in-out w-full"
                  onClick={()=>navigate('/register')}>Sign UP</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Login