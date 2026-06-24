import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [n, setN] = useState(5);
  const [search, setSearch] = useState("");

  useEffect(() => {
  fetch("http://localhost:5000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div>
      <h1>Products</h1>
      <input
        type="number"
        value={n}
        onChange={(e) => setN(e.target.value)}
      />
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {products
        .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
        .slice(0, n)
        .map((p) => (
          <p key={p.id}>{p.title}</p>
        ))}
    </div>
  );
}

export default App; 