import React, { createContext, useReducer } from "react";
import reducer from "../Reducer/Reducer";
import resources from "../Data/Resources";
import employees from "../Data/Employees";

export const GlobalContext = createContext();

const initialState = {
  // Ensure each resource has `stock` and `initialStock` and an `available` flag
  
  resources: resources.map(r => {
    const stock = typeof r.stock === "number" ? r.stock : 5; // default 5 copies
    return { ...r, stock, initialStock: stock, available: stock > 0 };
  }),
  employees: employees,
  borrowHistory: [],
  selectedResourceId: null,
};

export const GlobalProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <GlobalContext.Provider value={{ state, dispatch }}>
      {children}
    </GlobalContext.Provider>
  );
};
