import React, { useState } from 'react'
import axios from 'axios';
export default function Bai1() {
    const [image, setImage] = useState<string>("")
    const [url,setUrl] = useState<string>("")
    const handleChange = (e:any) => {
        setImage(e.target.files[0])
    }
    const saveImage = async ()=>{
        console.log("2222",image);
        const formData = new FormData();
        formData.append('file', image   );  
        formData.append('upload_preset', import.meta.env.VITE_PROJECT_NAME)
        formData.append('cloud_name', import.meta.env.VITE_CLOUD_NAME);
        try {
            const response = await axios.post(`https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUD_NAME}/image/upload`,formData)
            setUrl(response.data.url)
        } catch (error) {
            console.log(error);
        }
    }
  return (
    <div>
      <input type="file" onChange={handleChange}/>
      <button onClick={saveImage}>Upload</button>
      <img src={url} alt="" />
    </div>
  )
}
