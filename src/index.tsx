import React, { useState } from "react";
import ComplexProductGrid from "./ComplexProductGrid";

export default function App() {
  const [keyword, setKeyword] = useState("");
  const [products, setProducts] = useState([]);

  const handleSearch = (e) => {
    const val = e.target.value;
    setKeyword(val);

    // 模拟搜索逻辑：包含竞态条件和无效的“防抖”模拟
    setTimeout(async () => {
      if (val) {
        try {
          // 注意：这里保留了你的 mock 地址，实际演示时如果接口不通，
          // 面试者需要能发现这里的逻辑错误或使用 mock 数据
          const res = await fetch(`https://api.example.com/search?q=${val}`);
          const data = await res.json();
          setProducts(data);
        } catch (err) {
          // 这里的错误处理也是考察点：比如频繁请求导致的失败
          console.error("Fetch error:", err);
        }
      } else {
        setProducts([]);
      }
    }, 500); // 这里的 setTimeout 并没有清除机制，会触发典型的 Race Condition
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>Shopify 搜索模拟</h2>
      <p style={{ fontSize: "12px", color: "#666" }}>
        提示：输入过快时观察卡顿，并思考搜索结果的准确性。
      </p>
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
      {/* 高开销组件 */}
      <ComplexProductGrid products={products} />
    </div>
  );
}

// 因为没有做 external，避免多个版本react冲突，统一从window对象中获取
//@ts-ignore
window.ReactDOM.render(<App />, document.getElementById("root"));
