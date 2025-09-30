import React, { useEffect, useState } from 'react';
import UploadImage from './components/Bai1';
import Bai2 from './components/PTIT_CNTT3_IT204_Session39_Bai02/Bai2';
import ProductForm from "./components/PTIT_CNTT3_IT204_Session39_Bai03/ProductForm";
import ProductList from "./components/PTIT_CNTT3_IT204_Session39_Bai03/PoductLists";
import axios from "axios";

type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
};

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);

  // ✅ Lấy dữ liệu khi load trang
  useEffect(() => {
    axios.get("http://localhost:8080/products").then(res => {
      setProducts(res.data);
    }).catch(err => console.error("Lỗi load sản phẩm:", err));
  }, []);

  // ✅ Thêm vào JSON-SERVER
  const handleAdd = async (p: Product) => {
    try {
      const res = await axios.post("http://localhost:8080/products", p);
      setProducts(prev => [res.data, ...prev]);
    } catch (err) {
      console.error("Lỗi khi thêm:", err);
    }
  };

  // ✅ Xóa trên JSON-SERVER
  const handleDelete = async (id: string) => {
    if (!confirm("Xóa sản phẩm này?")) return;

    try {
      await axios.delete(`http://localhost:8080/products/${id}`);
      setProducts(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      console.error("Lỗi khi xóa:", err);
    }
  };

  return (
    <div>
      {/* <UploadImage /> */}
      {/* <Bai2 /> */}
      {/* Bai3 */}
      <ProductForm onAdd={handleAdd} />
      <ProductList products={products} onDelete={handleDelete} />
    </div>
  );
}
