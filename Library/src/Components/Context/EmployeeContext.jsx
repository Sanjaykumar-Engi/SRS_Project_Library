import React, { createContext, useReducer, useContext } from "react";

// Initial State
const initialState = {
  employees: [],
};

// Actions
const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_EMPLOYEE":
      // prevent duplicate ID
      if (state.employees.some(emp => emp.id === action.payload.id)) {
        alert("Employee ID already exists!");
        return state;
      }
      return { ...state, employees: [...state.employees, action.payload] };
    case "REMOVE_EMPLOYEE":
      return {
        ...state,
        employees: state.employees.filter(emp => emp.id !== action.payload),
      };
    default:
      return state;
  }
};

const EmployeeContext = createContext();

export const useEmployees = () => useContext(EmployeeContext);

export const EmployeeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <EmployeeContext.Provider value={{ state, dispatch }}>
      {children}
    </EmployeeContext.Provider>
  );
};