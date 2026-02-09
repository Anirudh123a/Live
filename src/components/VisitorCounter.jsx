import { useEffect, useState } from "react";
import "./VisitorCounter.css";

export default function VisitorCounter() {
  const [count, setCount] = useState(null);

  useEffect(() => {
    fetch(import.meta.env.VITE_VISITOR_API)
      .then((res) => res.json())
      .then((data) => {
        setCount(data.count);
      })
      .catch(() => {
        setCount("—");
      });
  }, []);

  return (
    <div className="counterBox">
      <h3>Total Visitors</h3>
      <h1>{count ?? "…"}</h1>
    </div>
  );
}
