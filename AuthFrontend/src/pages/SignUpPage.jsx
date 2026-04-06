import { useState } from 'react'
import { motion } from 'framer-motion'
import Input from '../components/Input'
import {User ,Mail,Lock} from "lucide-react"
import {Link, useNavigate} from 'react-router-dom'
import axios from 'axios'
import PasswordStrenghtMeter from '../components/PasswordStrenghtMeter'

const SignUpPage = () => {
    const [name,setName]=useState('')
    const [email,setEmail]=useState('')
    const [password,setPassword]=useState('')
    const [isLoading,setIsLoading]=useState(false)
    const [error,setError]=useState('')
    const navigate=useNavigate()

    const handleSignUp=(e)=>{
        e.preventDefault();
        setError('');
        setIsLoading(true);
        
        // Handle sign up logic here (e.g., form validation, API call)
        console.log('Sign Up:', { name, email, password }); 
        const userData={
            name,email,password
        }
        // In your axios instance or individual calls
axios.post('http://localhost:5000/api/auth/signup', userData, {
  withCredentials: true  // ✅ needed to send/receive cookies
})
            .then(response => {
                console.log('Sign Up successful:', response.data);
                // Redirect to email verification page after successful signup
                navigate('/verify-Email');
            })
            .catch(error => {
                console.error('Sign Up failed:', error);
                setError(error.response?.data?.message || 'Sign up failed. Please try again.');
            })
            .finally(() => {
                setIsLoading(false);
            });

    }


  return (
    <motion.div 
    initial={{opacity:0,y:20}}
    animate={{opacity:1,y:0}}
    transition={{duration:0.5}}
    className='max-w-md w-full bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden'
    >

    <div className='p-8'>
        <h2 className='text-3xl font-bold mb-6 text-center bg-gradient-to-r from-green-400 to-emerald-500 text-transparent bg-clip-text'>
            Create Account
        </h2>
        {error && (
          <div className='mb-4 p-3 bg-red-500 bg-opacity-20 border border-red-500 text-red-400 rounded-lg text-sm'>
            {error}
          </div>
        )}
        <form onSubmit={handleSignUp}>
        <Input icon={User} type='text' placeholder='Full Name' value={name} onChange={(e)=>setName(e.target.value) } />
        <Input icon={Mail} type='text' placeholder='Email Address' value={email} onChange={(e)=>setEmail(e.target.value) } />
        <Input icon={Lock} type='text' placeholder='Password' value={password} onChange={(e)=>setPassword(e.target.value) } />

        {/* Passsword Strength */}
        <PasswordStrenghtMeter password={password}/>
        <motion.button
						className='mt-5 w-full py-3 px-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white 
						font-bold rounded-lg shadow-lg hover:from-green-600
						hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2
						 focus:ring-offset-gray-900 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
						whileHover={{ scale: 1.02 }}
						whileTap={{ scale: 0.98 }}
						type='submit'
						disabled={isLoading}
						
					>{isLoading ? "Creating Account..." : "SignUp"}</motion.button>
    </form>

    
    </div>
    <div className='px-8 py-4 bg-gray-900 bg-opacity-50 flex justify-center'>
      <p className='text-sm text-gray-400'> Already have an account ?{" "} <Link to={"/login"} className='text-green-400 hover:underline'>Login </Link></p>
    </div>
    

    </motion.div>
  )
}

export default SignUpPage