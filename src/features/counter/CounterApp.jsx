import { useState } from "react";

function CounterApp(){
    const [count, setCount] = useState(0);
    const increment = () => setCount(count + 1);
    const decrement = () => setCount(count - 1);
    const reset = () => setCount(0);

    return (
        <div className="card text-center p-4 shadow-sm">
            <div className="mb-3">React Counter</div>
            <h1 className="display-3">{count}</h1>

            <div className="btn-group mt-3">
                <button className="btn btn-success" onClick={increment}>+1</button>
                <button className="btn btn-warning" onClick={reset}>Reset</button>
                <button className="btn btn-danger" onClick={decrement}>-1</button>
            </div>
        </div>
    )
}

export default CounterApp