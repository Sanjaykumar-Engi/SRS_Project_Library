import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { GlobalProvider } from "./Components/Context/GlobalContext";
import ResourceList from "./Componentsomponents/ResourceList";
import EmployeeList from "./Components/EmployeeList";
import BorrowForm from "./Components/BorrowForm";
import FineDashboard from "./Components/FineDashboard";
import ResourceDashboard from "./Components/ResourceDashboard";
import { AppBar, Toolbar, Button } from "@mui/material";

function App() {
  return (
    <GlobalProvider>
      <Router>
        <AppBar position="static">
          <Toolbar>
            <Button color="inherit" component={Link} to="/">Dashboard</Button>
            <Button color="inherit" component={Link} to="/resources">Resources</Button>
            <Button color="inherit" component={Link} to="/employees">Employees</Button>
            <Button color="inherit" component={Link} to="/borrow">Borrow</Button>
            <Button color="inherit" component={Link} to="/fines">Fines</Button>
          </Toolbar>
        </AppBar>
        <Routes>
          <Route path="/" element={<ResourceDashboard />} />
          <Route path="/resources" element={<ResourceList />} />
          <Route path="/employees" element={<EmployeeList />} />
          <Route path="/borrow" element={<BorrowForm />} />
          <Route path="/fines" element={<FineDashboard />} />
        </Routes>
      </Router>
    </GlobalProvider>
  );
}

export default App;
