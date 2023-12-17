import React, { useState } from 'react';
import axios from 'axios';
import SideNavbar from './SideNavbar';
import {useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';



function AddSlide() {
    const [file, setFile] = useState([]);

    const handleFileChange = (event) => {
      setFile(event.target.files[0]);
    };
  
    const handleUpload = () => {
      if (!file) {
        return;
      }
  
      const formData = new FormData();
      formData.append('file', file);
  
      axios.post('https://api.pustakanchhotel.com/api/uploadslide', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
        .then((res) => {
          if(res.status === 200){
            toast.success("Image Uploading Successfully");
            navigate(-1)

          }
        })
        .catch((err) => {
          toast.error(err)
        });
    };
  
    const navigate = useNavigate();

  return (
    <>
     <SideNavbar/>

    <div className="container">
    
     <div className='form-control'>
     <h3 className='my-2'>Upload Slide Image</h3>
      <input className='form-control ' type="file" name="file" id="file" onChange={handleFileChange} />
     
      <button  className='btn btn-outline-success my-2' onClick={handleUpload}>Upload</button>
      <button className='btn btn-outline-primary mx-2'  onClick={() => navigate(-1)}>Go Back</button>
      </div>
      </div>
   
    </>
  )
}

export default AddSlide;