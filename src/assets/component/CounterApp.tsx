import { useState } from "react";

function CounterApp() {
  const [valueOne, setCountValueOne] = useState(0);
  const [valueTwo, setCountValueTwo] = useState(0);

  function incrementOne() {
    setCountValueOne(valueOne + 1);
  }

  function incrementTwo() {
    setCountValueTwo(valueTwo + 1);
  }

  function reset() {
    setCountValueOne(0);
    setCountValueTwo(0);
  }

  return (
    <div>
      <button onClick={incrementOne}>
        Clicked {valueOne} {valueOne === 1 ? "time" : "times"}
      </button>
      <button onClick={incrementTwo}>
        Clicked {valueTwo} {valueTwo === 1 ? "time" : "times"}
      </button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default CounterApp;
