import { FC } from 'react';
import { useCounterStore } from '../store';

const Counter: FC = () => {
  const { count, increment, decrement, reset } = useCounterStore();

  return (
    <div className="counter-container">
      <h2>Counter</h2>
      <div className="counter-display">
        <p>{count}</p>
      </div>
      <div className="button-group">
        <button onClick={decrement} className="btn btn-danger">
          Decrement
        </button>
        <button onClick={reset} className="btn btn-secondary">
          Reset
        </button>
        <button onClick={increment} className="btn btn-success">
          Increment
        </button>
      </div>
    </div>
  );
};

export default Counter;
