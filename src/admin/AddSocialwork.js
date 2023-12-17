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
    
    
};
const AddSocialwork =()=>{
    const [state,setState]=useState(initialState);
    const{title,description,image}=state;
    
    const navigate = useNavigate();
    const { id } = useParams();
    

    useEffect(()=>{
        axios.get("https://api.pustakanchhotel.com/api/getsocialwork/",{id}).then((resp) => setState({...resp.data[id-1]}))
    },[id]);
    
    const handlesubmit=(e)=>{
     const userData = { title, description,image};
       e.preventDefault();
       if(!title||!description ||!image){
        toast.error("Please Fill Input field");
       }
       else{
        if(!id){
            axios.post("https://api.pustakanchhotel.com/api/uploadsocialwork", userData,{
                headers: {
                    'Content-Type': 'multipart/form-data',
                  },
            }).then(()=>{
            setState({title :" ",description:" ",image :" "});
        }).catch((err)=>toast.error(err.response.data));
        toast.success(" Added Succesfully");
        }
        else{
            axios.put(`${id}`,{title, description}).then(()=>{
                setState({title :"",description:""})
            }).catch((err)=>toast.error(err.response.data));
            toast.success(" Update Succesfully"); 
        }
        setTimeout(()=>navigate("/admin/socialwork"),500);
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
        <h1 className="text-center">{id ? "Update" : "Add"} Data</h1>
        <div className="container" style={{marginTop:'-60px'}}>
            <form className="form-control" onSubmit={handlesubmit}>
            <div class="form-group mb-2">
                <label className="form-label" htmlFor="Title">Title:</label>
                <input type="text" class="form-control" id="title" name="title" placeholder="Enter the title" value={title||""} onChange={handleInputchange}/>
                </div>
                <div class="form-group mb-2">
                <label className="form-label" htmlFor="Description">Description:</label>
                <textarea type="text"  class="form-control" id="description" name="description" placeholder="Enter the description" value={description||""} onChange={handleInputchange}/>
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

export default AddSocialwork;