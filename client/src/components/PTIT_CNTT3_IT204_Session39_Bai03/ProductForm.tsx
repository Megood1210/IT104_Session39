import axios from "axios";
import { useRef, useState } from "react";

type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
};

type Props = {
  onAdd: (p: Product) => void;
};

export default function ProductForm({ onAdd }: Props) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState<number | "">("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");

  const [errors, setErrors] = useState<{[k: string]: string}>({});
  const [uploading, setUploading] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const validate = () => {
    const e: {[k: string]: string} = {};
    if (!name.trim()) e.name = "Tên sản phẩm bắt buộc";
    if (price === "" || Number(price) < 0) e.price = "Giá không hợp lệ";
    if (!file) e.file = "Cần chọn ảnh sản phẩm";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const uploadToCloudinary = async (file: File): Promise<string | null> => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", import.meta.env.VITE_UPLOAD_PRESET); 

    try {
        const response = await axios.post(
        `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUD_NAME}/image/upload`,
        formData
        );
        return response.data.secure_url;
    } catch (err) {
        console.error("Upload thất bại:", err);
        return null;
    }
};


  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null;
    setFile(f);
    if (f){ 
        setPreview(URL.createObjectURL(f));
    }else{ 
        setPreview("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || !file){ 
        return;
    }

    try {
      setUploading(true);
      const imageUrl = await uploadToCloudinary(file);

      const product: Product = {
        id: `${Date.now()}-${Math.floor(Math.random() * 100000)}`,
        name: name.trim(),
        price: Number(price),
        description: description.trim(),
        imageUrl: imageUrl ?? ""
      };

      onAdd(product);

      setName("");
      setPrice("");
      setDescription("");
      setFile(null);
      setPreview("");
      setErrors({});
      fileInputRef.current && (fileInputRef.current.value = "");
    } catch (err) {
      console.error(err);
      alert("Không thể upload ảnh");
    } finally {
      setUploading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{
      border: "1px solid #eee",
      padding: 16,
      borderRadius: 12,
      marginBottom: 24,
      fontFamily: "sans-serif"
    }}>
      <h2 style={{ margin: "0 0 12px", fontSize: 20 }}>Quản lý sản phẩm</h2>

      <label style={{ display: "block", marginBottom: 8 }}>
        * Tên sản phẩm
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Nhập tên sản phẩm"
          style={{ width: "100%", padding: 10, marginTop: 6, borderRadius: 8, border: "1px solid #ddd" }}
        />
        {errors.name && <div style={{ color: "#d32f2f", fontSize: 12 }}>{errors.name}</div>}
      </label>

      <label style={{ display: "block", marginBottom: 8 }}>
        * Giá
        <input
          type="number"
          value={price}
          onChange={e => setPrice(e.target.value === "" ? "" : Number(e.target.value))}
          placeholder="Nhập giá sản phẩm"
          style={{ width: "100%", padding: 10, marginTop: 6, borderRadius: 8, border: "1px solid #ddd" }}
        />
        {errors.price && <div style={{ color: "#d32f2f", fontSize: 12 }}>{errors.price}</div>}
      </label>

      <label style={{ display: "block", marginBottom: 8 }}>
        Mô tả
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Nhập mô tả sản phẩm"
          rows={3}
          style={{ width: "100%", padding: 10, marginTop: 6, borderRadius: 8, border: "1px solid #ddd", resize: "vertical", fontFamily: "sans-serif" }}
        />
      </label>

      <div style={{ marginBottom: 12 }}>
        * Ảnh sản phẩm
        <div style={{ display: "flex", gap: 14, alignItems: "center", marginTop: 6 }}>
          <label
            style={{
              width: 120,
              height: 120,
              border: "1px dashed #bbb",
              borderRadius: 12,
              display: "grid",
              placeItems: "center",
              cursor: "pointer",
              background: "#fafafa"
            }}
          >
            {preview ? (
              <img src={preview} alt="preview" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 12 }} />
            ) : (
              <div style={{ color: "#666" }}>+ Upload</div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              hidden
            />
          </label>

          {errors.file && <div style={{ color: "#d32f2f", fontSize: 12 }}>{errors.file}</div>}
        </div>
      </div>

      <button
        type="submit"
        disabled={uploading}
        style={{
          background: uploading ? "#9e9e9e" : "#1976d2",
          color: "#fff",
          border: "none",
          padding: "10px 16px",
          borderRadius: 8,
          cursor: uploading ? "not-allowed" : ""
        }}
      >
        {uploading ? "Đang tải ảnh" : "Thêm sản phẩm"}
      </button>
    </form>
  );
}
