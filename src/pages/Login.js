import React, { useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/js/bootstrap.bundle';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Login.css'
import { useNavigate } from 'react-router-dom';
import {toast} from "react-toastify";




const Login= ({ setLoggedIn }) => {
   const [values, setValues] = useState ({
    email: '',
    password:'',
   })
   const navigate = useNavigate();

   axios.defaults.withCredentials =true;
   const handlesubmit = (e) =>{
    e.preventDefault();
    axios.post('https://api.pustakanchhotel.com/api/login',values)
    .then((res) => {
        if(res.status === 200){
            sessionStorage.setItem('isLoggedIn', 'true');
           navigate('/admin/dashboard');
           
        }
        if(res.status === 401){
            toast.error("Invalid UserId or Password");
        }
        else{
            toast.error(res.message);
        }
    })
    .catch((err) => toast.error("Invalid UserId or Password"));
   }
  return (
    <div className="container" id="login">
            <form className="form-control" onSubmit={handlesubmit}>
            <h2>Login</h2>
            <div class="form-group mb-2">
                <label className="form-label" htmlFor="EmailId">Email-Id:</label>
                <input type="email"  class="form-control" id="email" name="email" placeholder="Enter the emailid"  onChange={ e => setValues({...values,email:e.target.value}) }/>
            </div>
            <div class="form-group mb-2">
                <label className="form-label" htmlFor="Password">Password:</label>
                <input type="password"  class="form-control" id="password" name="password" placeholder="Enter the password"  onChange={ e => setValues({...values,password:e.target.value}) }/>
            </div>  
            <div class="form-group mb-2">
                <button type="submit" class="btn btn-primary w-50">Submit</button>
            </div>
            </form>
    </div>
   )};
  

export default Login;
