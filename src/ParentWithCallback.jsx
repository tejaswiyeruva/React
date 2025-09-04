import { useCallback, useState } from "react";
import ButtonWithCallback from "./ButtonWithCallback";

function ParentWithCallback() {
      const [count, setCount] = useState(0);
      const [other, setOther] = useState(false);

      const increment = useCallback(() => {
        setCount((prev) => prev + 1);
        console.log("with : increment function created");
      }, [])

  return (
    <div>
      <h2>Parent Component - With Callback</h2>
            <p>Count : {count}</p>


      <ButtonWithCallback onClick={increment}>Increment</ButtonWithCallback> <br></br>
            <button onClick={() => setOther(!other)}>Toggle Other State {other.toString()}</button>
    </div>
  );
}
export default ParentWithCallback;