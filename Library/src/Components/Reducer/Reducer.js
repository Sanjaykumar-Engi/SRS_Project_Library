export default function reducer(state, action) {
  switch(action.type) {
    case "DECREMENT_STOCK":
      // payload: { resourceId: number }
      return {
        ...state,
        resources: state.resources.map(res => {
          if (res.id === action.payload.resourceId) {
            const newStock = Math.max(0, (res.stock || 0) - 1);
            return { ...res, stock: newStock, available: newStock > 0 };
          }
          return res;
        })
      };

    case "INCREMENT_STOCK":
      // payload: { resourceId: number }
      return {
        ...state,
        resources: state.resources.map(res => {
          if (res.id === action.payload.resourceId) {
            const newStock = (res.stock || 0) + 1;
            return { ...res, stock: newStock, available: newStock > 0 };
          }
          return res;
        })
      };
    case "BORROW_RESOURCE":
      return {
        ...state,
        resources: state.resources.map(res =>
          res.id === parseInt(action.payload.resourceId) 
          ? { ...res, available: false } 
          : res
        ),
        borrowHistory: [...state.borrowHistory, {
          employeeId: action.payload.employeeId,
          resourceId: parseInt(action.payload.resourceId),
          date: new Date().toLocaleDateString()
        }]
      };

    case "RETURN_RESOURCE":
      return {
        ...state,
        resources: state.resources.map(res =>
          res.id === parseInt(action.payload.resourceId) 
          ? { ...res, available: true } 
          : res
        )
      };
    // case "BORROW_RESOURCE":
    //   return {
    //     ...state,
    //     resources: state.resources.map(res =>
    //       res.id === parseInt(action.payload.resourceId) 
    //       ? { ...res, available: false } 
    //       : res
    //     ),
    //     borrowHistory: [...state.borrowHistory, {
    //       employeeId: action.payload.employeeId,
    //       resourceId: parseInt(action.payload.resourceId),
    //       date: new Date().toLocaleDateString()
    //     }]
    //   };

    // case "RETURN_RESOURCE":
    //   return {
    //     ...state,
    //     resources: state.resources.map(res =>
    //       res.id === parseInt(action.payload.resourceId) 
    //       ? { ...res, available: true } 
    //       : res
    //     )
    //   };


    case "BORROW_RESOURCE":
  return {
    ...state,
    resources: state.resources.map(res =>
      res.id === parseInt(action.payload.resourceId)
        ? { 
            ...res, 
            stock: Math.max(0, (res.stock || 0) - 1),
            available: (res.stock || 0) - 1 > 0
          }
        : res
    ),
    borrowHistory: [
      ...state.borrowHistory,
      {
        employeeId: action.payload.employeeId,
        resourceId: parseInt(action.payload.resourceId),
        date: new Date().toLocaleDateString(),
      },
    ],
  };

case "RETURN_RESOURCE":
  return {
    ...state,
    resources: state.resources.map(res =>
      res.id === parseInt(action.payload.resourceId)
        ? { 
            ...res, 
            stock: (res.stock || 0) + 1,
            available: true
          }
        : res
    ),
  };

  case "SET_SELECTED_RESOURCE":
    // payload: { resource: {...}, employeeId?: any }
    return {
      ...state,
      selectedResourceId: action.payload.resource || null,
      // only set selectedEmployeeId if payload.employeeId is an object with an id (avoid string IDs)
      selectedEmployeeId: action.payload.employeeId && typeof action.payload.employeeId === 'object'
        ? action.payload.employeeId
        : state.selectedEmployeeId || null,
    };

  case "CLEAR_SELECTED_RESOURCE":
    return {
      ...state,
      selectedResourceId: null,
    };


    case "ADD_EMPLOYEE":
      // payload: { id, name, email, phone, role, dateOfJoining, dateOfBirth, gender, bloodGroup, address, emergencyContactName, emergencyContactPhone, status }
      return {
        ...state,
        employees: [...state.employees, {
          id: action.payload.id,
          name: action.payload.name,
          email: action.payload.email,
          phone: action.payload.phone,
          role: action.payload.role,
          dateOfJoining: action.payload.dateOfJoining,
          dateOfBirth: action.payload.dateOfBirth,
          gender: action.payload.gender,
          bloodGroup: action.payload.bloodGroup,
          address: action.payload.address,
          emergencyContactName: action.payload.emergencyContactName,
          emergencyContactPhone: action.payload.emergencyContactPhone,
          status: action.payload.status
        }]
      };

    case "DELETE_EMPLOYEE":
      // payload: { id: number }
      return {
        ...state,
        employees: state.employees.filter(emp => emp.id !== action.payload.id)
      };
    case "REMOVE_EMPLOYEE":
      // alias for DELETE_EMPLOYEE
      return {
        ...state,
        employees: state.employees.filter(emp => emp.id !== action.payload.id)
      };

    default:
      return state;
  }
}
