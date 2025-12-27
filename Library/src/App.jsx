import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { GlobalProvider } from "./Components/Context/GlobalContext";
import Header from "./Components/Header";
import HomePage from "./Components/HomePage";
import ResourceList from "./Components/ResourceList";
import ResourceDetails from "./Components/ResourceDetails";
import AddEmployeePage from "./Components/AddEmployeePage";
import EmployeeListPage from "./Components/EmployeeListPage";
import BorrowForm from "./Components/BorrowForm";
import FineDashboard from "./Components/FineDashboard";
import ResourceDashboard from "./Components/ResourceDashboard";
import { Box } from "@mui/material";

function App() {
  return (
    <GlobalProvider>
      <Router>
        {/* Header Navigation */}
        <Header />

        {/* Page Content */}
        <Box sx={{ marginTop: 2, minHeight: "calc(100vh - 70px)" }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/dashboard" element={<ResourceDashboard />} />
            <Route path="/resources" element={<ResourceList />} />
            <Route path="/employees/add" element={<AddEmployeePage />} />
            <Route path="/employees/list" element={<EmployeeListPage />} />
            <Route path="/borrow" element={<BorrowForm />} />
            <Route path="/fines" element={<FineDashboard />} />
            <Route path="/resource-details" element={<ResourceDetails />} />
          </Routes>
        </Box>
      </Router>
    </GlobalProvider>
  );
}

export default App;