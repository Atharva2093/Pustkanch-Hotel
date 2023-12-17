import React,{useState,useEffect} from "react";
import {useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import SideNavbar from './SideNavbar';
import 'bootstrap/dist/js/bootstrap.bundle';
import 'bootstrap/dist/css/bootstrap.min.css';
import {toast} from "react-toastify";

const initialState={ 
    award: "",
    year: "",
    
    
};
const AddAward =()=>{
    const [state,setState]=useState(initialState);
    const{award,year}=state;
    
    const navigate = useNavigate();
    const { id } = useParams();
    

    useEffect(()=>{
        axios.get("https://api.pustakanchhotel.com/api/getaward/",{id}).then((resp) => setState({...resp.data[id-1]}))
    },[id]);
    
    const handlesubmit=(e)=>{
     const userData = { award,year };
       e.preventDefault();
       if(!award||!year){
        toast.error("Please Fill Input field");
       }
       else{
        if(!id){
            axios.post("https://api.pustakanchhotel.com/api/uploadaward", userData,{
            }).then(()=>{
            setState({award :" ",year :""});
        }).catch((err)=>toast.error(err.response.data));
        toast.success(" Added Succesfully");
        }
        else{
            axios.put(`${id}`,{award, year}).then(()=>{
                setState({award :"",year:""})
            }).catch((err)=>toast.error(err.response.data));
            toast.success(" Update Succesfully"); 
        }
        setTimeout(()=>navigate("/admin/awards"),500);
    }
};

    const handleInputchange=(e)=>{
        const { name, value } = e.target;
          setState({ ...state, [name]: value });
    
      };
    return(
        <>
        <SideNavbar/>
        <h1 className="text-center">{id ? "Update" : "Add"} Data</h1>
        <div className="container" style={{marginTop:'-60px'}}>
            <form className="form-control" onSubmit={handlesubmit}>
            <div class="form-group mb-2">
                <label className="form-label" htmlFor="Award">Award:</label>
                <input type="text" class="form-control" id="award" name="award" placeholder="Enter the Award Name"  onChange={handleInputchange}/>
                </div>
                <div class="form-group mb-2">
  <label className="form-label" htmlFor="caption">Year:</label>
  <input
    type="number"
    class="form-control"
    id="year"
    name="year"
    placeholder="Enter the Year"
    min="1900"
    max="3099"
    onChange={handleInputchange}
  />
</div>
               
                <input type="submit" className="btn btn-success my-1 mx-1 " value={id ? "Update" : "Add"} />
                <button className='btn btn-outline-primary mx-2'  onClick={() => navigate(-1)}>Go Back</button>
               
            </form>
            

        </div>
        </>
    )
}

export default AddAward;