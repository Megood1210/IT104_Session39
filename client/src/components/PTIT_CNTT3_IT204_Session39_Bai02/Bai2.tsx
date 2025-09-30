import React, { useState } from 'react';
import axios from 'axios';

export default function Bai2() {
    const [images, setImages] = useState<File[]>([]);
    const [urls, setUrls] = useState<string[]>([]);

    const handleChange = (e: any) => {
    setImages([...e.target.files]);
    };

    const saveImages = async () => {
        if (images.length === 0) {
            return;
        }

    for (const image of images) {
      const formData = new FormData();
      formData.append("file", image);
      formData.append("upload_preset", import.meta.env.VITE_PROJECT_NAME);
      formData.append("cloud_name", import.meta.env.VITE_CLOUD_NAME);

      try {
        const response = await axios.post(
          `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUD_NAME}/image/upload`,
          formData
        );

        setUrls((prev) => [...prev, response.data.url]);
      } catch (error) {
        console.log("Lỗi upload:", error);
      }
    }
  };

  return (
    <div>
      <input type="file" multiple onChange={handleChange} />
      <button onClick={saveImages}>Upload</button>

      <div style={{ marginTop: "20px" }}>
        {urls.map((url, index) => (
          <img
            key={index}
            src={url}
            alt={`Uploaded ${index}`}
            width={200}
            style={{ marginRight: "10px", borderRadius: "8px" }}
          />
        ))}
      </div>
    </div>
  );
}
