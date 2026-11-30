import CompE from "./compE";

function CompC({ count, setCount }) {
  return (
    <div>
      <CompE count={count} setCount={setCount} />
    </div>
  );
}

export default CompC;
