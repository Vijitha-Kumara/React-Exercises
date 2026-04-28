import { useState } from "react";

function Input() {
  const [inputName, setInputName] = useState("");
  function inputChange(event: any) {
    setInputName(event.target.value);
  }

  function reset() {
    setInputName("");
  }

  function example() {
    setInputName("Alice");
  }
  return (
    <div>
      <input
        placeholder="Type a name here"
        onChange={inputChange}
        value={inputName}
      />
      <button onClick={reset}>Reset</button>
      <button onClick={example}>Example</button>
      <p>Hello {inputName}</p>
    </div>
  );
}

export default Input;
