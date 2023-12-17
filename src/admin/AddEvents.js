import React,{useState,useEffect} from "react";
import {useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import SideNavbar from './SideNavbar';
import 'bootstrap/dist/js/bootstrap.bundle';
import 'bootstrap/dist/css/bootstrap.min.css';
import {toast} from "react-toastify";

const initialState={ 
    title: "",
    description: "",
    image:null,
    date:"",
    eventid:"",
    time:"",
    amount:"",
    status:"",
};
const AddEvents =()=>{
    const [state,setState]=useState(initialState);
    const{eventid,title,description,image,date,amount,time,status}=state;
    
    const navigate = useNavigate();
    const { id } = useParams();
    

    useEffect(()=>{
        axios.get("https://api.pustakanchhotel.com/api/getevents/",{id}).then((resp) => setState({...resp.data[id-1]}))
    },[id]);
    
    const handlesubmit=(e)=>{
     const userData = { eventid,title, description,image,date,time,amount,status};
       e.preventDefault();
       if(!title||!description || !date ||!image ||!status  ||!amount){
        toast.error("Please Fill Input field");
       }
       else{
        if(!id){
            axios.post("https://api.pustakanchhotel.com/api/uploadevent", userData,{
                headers: {
                    'Content-Type': 'multipart/form-data',
                  },
            }).then(()=>{
            setState({eventid : " " , title :" ",description:" ",image :" ",date:"",time:"", amount: " ", status:""});
            toast.success(" Added Succesfully");
        }).catch((err)=>toast.error(err.response.data));
       
        }
        else{
            axios.put(`${id}`,{title, description, date}).then(()=>{
                setState({title :"",description:"",date:"",amount:"",time:"",eventid:""})
            }).catch((err)=>toast.error(err.response.data));
            toast.success(" Update Succesfully"); 
        }
        setTimeout(()=>navigate("/admin/events"),500);
    }
};

    const handleInputchange=(e)=>{
        const { name, value, files } = e.target;
        if (name === "image") {
          setState({ ...state, image: files[0] });
        } else {
          setState({ ...state, [name]: value });
        }
      };
    return(
        <>
        
        <SideNavbar/>
        <h1 className="text-center" style={{color:'#1d1d1f'}}>{id ? "Update" : "Add"} Event Data</h1>
        <br/>
        <div className="container" style={{marginTop:'-60px'}}>
            
            <form className="form-control" onSubmit={handlesubmit}>
            <div class="form-group mb-2">
                <label className="form-label" htmlFor="Eventid">Event Id</label>
                <input type="text" class="form-control" id="eventid" name="eventid" placeholder="Enter the event id" value={eventid||""} onChange={handleInputchange}/>
                </div>
            <div class="form-group mb-2">
                <label className="form-label" htmlFor="Title">Title</label>
                <input type="text" class="form-control" id="title" name="title" placeholder="Enter the title" value={title||""} onChange={handleInputchange}/>
                </div>
                <div class="form-group mb-2">
                <label className="form-label" htmlFor="Description">Description</label>
                <textarea type="text"  class="form-control" id="description" name="description" placeholder="Enter the description" value={description||""} onChange={handleInputchange}/>
                </div>
                <div class="form-group mb-2">
                <label className="form-label" htmlFor="Date">Date</label>
                <input type="date"  class="form-control" id="date" name="date" value={date || ""} onChange={handleInputchange}/>
                </div>  
                <div class="form-group mb-2">
                <label className="form-label" htmlFor="Date">Time</label>
                <input type="time"  class="form-control" id="time" name="time" value={time  || ""} onChange={handleInputchange}/>
                </div>  
                <div class="form-group mb-2">
                <label className="form-label" htmlFor="amount">Amount</label>
                <input type="text"  class="form-control" placeholder="Enter amount" id="amount" name="amount" value={amount  || ""} onChange={handleInputchange}/>
                </div> 
                <div class="form-group mb-2"> 
                <label className="form-label" htmlFor="status">Payment Status</label>
                <select  class="form-control" name="status" id="status" value={status} onChange={handleInputchange}>
                <option >Select Status</option>
                    <option value="Free">Free</option>

                    <option value="Paid">Paid</option>
                    </select>
                    </div>
                <div class="form-group mb-2">
                <label className="form-label" htmlFor="Image">Image:</label>
                <input className='form-control ' type="file" name="image" id="image" onChange={handleInputchange} />
                </div> 
                
                <input type="submit" className="btn btn-success my-1 mx-1 " value={id ? "Update" : "Add"} />
                <button className='btn btn-outline-primary mx-2'  onClick={() => navigate(-1)}>Go Back</button>
               
            </form>
            

        </div>
        </>
    )
}

export default AddEvents;