import { useState } from "react";
import "./App.css";
import CompA from "./components/CompA";
import CompB from "./components/CompB";
import CompC from "./components/CompC";

function App() {
  const [count, setCount] = useState(0);
  return (
    <section id="center">
      <CompA count={count} setCount={setCount} />
      <CompB count={count} setCount={setCount} />
      <CompC count={count} setCount={setCount} />
    </section>
  );
}

export default App;
