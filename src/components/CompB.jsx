import CompD from "./CompD";

function CompB({ count, setCount }) {
  return (
    <div>
      <CompD count={count} setCount={setCount} />
    </div>
  );
}

export default CompB;
