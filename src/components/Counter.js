import { useCounter } from "../useCounter";

export const Counter = () => {
    const [count, increaseCount, decreaseCount, setCountToZero] = useCounter();

    return (
        <div>
            <h1>{count}</h1>
            <button onClick={increaseCount}>Increase</button>
            <button onClick={decreaseCount}>Decrease</button>
            <button onClick={setCountToZero}>Reset</button>
        </div>
    );
};