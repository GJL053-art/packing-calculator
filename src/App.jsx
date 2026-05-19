import { useState } from "react";

export default function App() {
  const [itemL, setItemL] = useState(10);
  const [itemW, setItemW] = useState(10);
  const [itemH, setItemH] = useState(10);

  const [boxL, setBoxL] = useState(50);
  const [boxW, setBoxW] = useState(50);
  const [boxH, setBoxH] = useState(50);

  const [qty, setQty] = useState(100);

  const [result, setResult] = useState(null);

  const calc = () => {
    const fitL = Math.floor(boxL / itemL);
    const fitW = Math.floor(boxW / itemW);
    const fitH = Math.floor(boxH / itemH);

    const perBox = fitL * fitW * fitH;

    if (perBox <= 0) {
      setResult({ error: "单个商品无法放入该箱子" });
      return;
    }

    const boxes = Math.ceil(qty / perBox);

    setResult({ perBox, boxes });
  };

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", fontFamily: "Arial" }}>
      <h1>📦 装箱计算器</h1>

      <h3>商品尺寸</h3>
      <input placeholder="长" type="number" value={itemL} onChange={e => setItemL(+e.target.value)} />
      <input placeholder="宽" type="number" value={itemW} onChange={e => setItemW(+e.target.value)} />
      <input placeholder="高" type="number" value={itemH} onChange={e => setItemH(+e.target.value)} />

      <h3>箱子尺寸</h3>
      <input placeholder="长" type="number" value={boxL} onChange={e => setBoxL(+e.target.value)} />
      <input placeholder="宽" type="number" value={boxW} onChange={e => setBoxW(+e.target.value)} />
      <input placeholder="高" type="number" value={boxH} onChange={e => setBoxH(+e.target.value)} />

      <h3>数量</h3>
      <input type="number" value={qty} onChange={e => setQty(+e.target.value)} />

      <br /><br />

      <button onClick={calc}>开始计算</button>

      {result && (
        <div style={{ marginTop: 20 }}>
          {result.error ? (
            <p style={{ color: "red" }}>{result.error}</p>
          ) : (
            <>
              <p>单箱可装数量：{result.perBox}</p>
              <p>需要箱数：{result.boxes}</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}