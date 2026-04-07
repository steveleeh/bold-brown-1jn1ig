import React from "react";

// 模拟一个渲染开销巨大的组件
const ComplexProductGrid = ({ products }) => {
  console.log("渲染 ComplexProductGrid...");

  // 故意增加计算压力：阻塞主线程
  const startTime = performance.now();
  while (performance.now() - startTime < 100) {
    // 模拟耗时操作 (100ms 阻塞)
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
