import { useState, createContext } from "react";

export let CounterContext = createContext(0);

export function CounterContextProvider(props) {
  const [counter, setcounter] = useState(0);
  const [userName, setUserName] = useState("");


  return (
    <CounterContext.Provider value={{ counter, userName, setcounter }}>
      {props.children}
    </CounterContext.Provider>
  );
}
