type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
};

type Props = {
  product: Product;
  onDelete: (id: string) => void;
};

export default function ProductCard({ product, onDelete }: Props) {
  return (
    <div style={{
      border: "1px solid #eee",
      borderRadius: 12,
      overflow: "hidden",
      boxShadow: "0 1px 6px rgba(0,0,0,.06)"
    }}>
      <img
        src={product.imageUrl}
        alt={product.name}
        style={{ width: "100%", height: 180, objectFit: "cover" }}
      />
      <div style={{ padding: 14 }}>
        <div style={{ fontWeight: 700, marginBottom: 6 }}>{product.name}</div>
        <div style={{ color: "#d32f2f", marginBottom: 6 }}>
          {product.price.toLocaleString()} đ
        </div>
        <div style={{ color: "#555", fontSize: 14, minHeight: 42 }}>
          {product.description}
        </div>

        <button
          onClick={() => onDelete(product.id)}
          style={{
            marginTop: 12,
            background: "transparent",
            color: "#d32f2f",
            border: "1px solid #d32f2f",
            padding: "6px 12px",
            borderRadius: 8,
            cursor: "pointer"
          }}
        >
          Xóa
        </button>
      </div>
    </div>
  );
}
