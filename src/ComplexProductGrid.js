import React from "react";

/**
 * 商品网格：列表区域故意做较重的工作，便于在真实输入场景下观察主线程与渲染成本。
 */
const ComplexProductGrid = ({ products }) => {
  const startTime = performance.now();
  while (performance.now() - startTime < 100) {
    // busy wait
  }

  return (
    <div
      style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}
    >
      {products.length > 0 ? (
        products.map((item, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ddd",
              padding: "10px",
              borderRadius: "8px",
            }}
          >
            <h4>{item.name || `商品 #${item.id}`}</h4>
            <p>Price: ${Math.floor(Math.random() * 1000)}</p>
          </div>
        ))
      ) : (
        <p>暂无搜索结果，尝试输入一些内容...</p>
      )}
    </div>
  );
};

export default ComplexProductGrid;
