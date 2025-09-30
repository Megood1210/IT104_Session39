import ProductCard from "./ProductCard";

type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
};

type Props = {
  products: Product[];
  onDelete: (id: string) => void;
};

export default function ProductList({ products, onDelete }: Props) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
      gap: 16
    }}>
      {products.map(p => (
        <ProductCard key={p.id} product={p} onDelete={onDelete} />
      ))}
    </div>
  );
}
