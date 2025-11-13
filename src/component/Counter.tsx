import * as React from "react";
import { useCounterStore, useUserStore } from "../store";
import { WRITE } from "../constants";

interface CounterProps {
  count?: number;
  user?: string;
}

export default function Counter({ count = 0, user = "Guest" }: CounterProps) {
  const {increment, decrement} = useCounterStore();
  const {permission, hasPermission} = useUserStore();
  return (
    <div>
      <h1>Hey {user}, Welcome to counter</h1>
      <p>Permission: {permission.join(", ")}</p>
      <h3>{count}</h3>

      {hasPermission(WRITE) ? (
        <>
          <button onClick={increment}>Increment</button>
          <button onClick={decrement}>Decrement</button>
        </>
      ) : (
        <p>You don't have permission to modify the counter.</p>
      )}
    </div>
  );
}