import React, { useState, type ChangeEvent } from "react";
import { createRoot } from "react-dom/client";
import ComplexProductGrid from "./ComplexProductGrid";
import { mockSearchProducts, type ProductRow } from "./mockSearchApi";

/**
 * 面试题：模拟带搜索框的商品列表页，用于讨论输入、网络请求与大量/重渲染之间的关系。
 * 业务实现刻意保留不完整之处，供候选人分析与改进。
 */
function App() {
  const [keyword, setKeyword] = useState("");
  const [products, setProducts] = useState<ProductRow[]>([]);

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setKeyword(val);

    setTimeout(async () => {
      if (val) {
        try {
          const data = await mockSearchProducts(val);
          setProducts(data);
        } catch (err) {
          console.error("Search error:", err);
        }
      } else {
        setProducts([]);
      }
    }, 500);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>Shopify 搜索模拟</h2>
      <input
        type="text"
        placeholder="搜索球鞋 (如: Jordan, Nike)..."
        onChange={handleSearch}
        value={keyword}
        style={{
          width: "300px",
          padding: "10px",
          fontSize: "16px",
          marginBottom: "20px",
        }}
      />
      <hr />
      <ComplexProductGrid products={products} />
    </div>
  );
}

const rootEl = document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
