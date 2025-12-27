import React, { useContext, useState, useRef, useEffect } from "react";
import { GlobalContext } from "./Context/GlobalContext";
import { Box, List, ListItem, ListItemText, Paper, TextField, Button, Typography, IconButton, Snackbar, Alert, Table, TableHead, TableBody, TableRow, TableCell } from "@mui/material";

function EmployeeList() {
  const { state, dispatch } = useContext(GlobalContext);
  const [empIdInput, setEmpIdInput] = useState("");
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [errors, setErrors] = useState({});
  const [successOpen, setSuccessOpen] = useState(false);
  const firstInputRef = useRef(null);

  const formatEmpId = (num) => {
    return `EMP${String(num).padStart(3, '0')}`;
  };
  useEffect(() => {
    // focus the first input when component mounts
    if (firstInputRef.current) firstInputRef.current.focus();
  }, []);

  const normalizeName = (raw) => {
    // collapse multiple spaces, trim, and title-case
    const cleaned = raw.replace(/\s+/g, ' ').trim();
    return cleaned.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
  };

  const validate = () => {
    const errs = {};

    const trimmedName = name.trim();
    if (!trimmedName) errs.name = 'Please enter employee name.';

    // Validate Employee ID if provided; otherwise allow auto-generation
    if (empIdInput) {
      if (!/^EMP\d{3}$/.test(empIdInput)) errs.empId = 'ID must be in format EMP001.';
      else {
        const idNum = parseInt(empIdInput.replace('EMP', ''), 10);
        const existsId = state.employees.some(e => e.id === idNum);
        if (existsId) errs.empId = 'Employee ID already exists.';
      }
    }

    // Prevent duplicate names (case-insensitive)
    const existsName = state.employees.some(e => e.name.toLowerCase() === trimmedName.toLowerCase());
    if (existsName) errs.name = 'Employee name already exists.';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Form is valid if name provided and no duplicate name, and if empId provided it must be valid and unique
  const isFormValid = () => {
    const trimmedName = name.trim();
    if (!trimmedName) return false;
    const existsName = state.employees.some(e => e.name.toLowerCase() === trimmedName.toLowerCase());
    if (existsName) return false;
    if (empIdInput) {
      if (!/^EMP\d{3}$/.test(empIdInput)) return false;
      const idNum = parseInt(empIdInput.replace('EMP', ''), 10);
      if (state.employees.some(e => e.id === idNum)) return false;
    }
    return true;
  };

  const handleAdd = () => {
    if (!validate()) return;

    // determine numeric id
    let newIdNum;
    if (empIdInput) {
      newIdNum = parseInt(empIdInput.replace('EMP', ''), 10);
    } else {
      const maxId = state.employees.reduce((m, e) => Math.max(m, e.id), 0);
      newIdNum = maxId + 1;
    }

    // normalize name before saving
    const normalized = normalizeName(name);
    dispatch({ type: 'ADD_EMPLOYEE', payload: { id: newIdNum, name: normalized, department: department.trim() } });

    // reset form
    setEmpIdInput("");
    setName("");
    setDepartment("");
    setErrors({});
    setSuccessOpen(true);
    if (firstInputRef.current) firstInputRef.current.focus();
  };

  const handleDelete = (id) => {
    const confirm = window.confirm('Delete this employee? This action cannot be undone.');
    if (!confirm) return;
    dispatch({ type: 'REMOVE_EMPLOYEE', payload: { id } });
  };

  return (
    <Paper sx={{ width: '95%', maxWidth: 1100, margin: '20px auto', padding: '28px', border: '2px solid #6a1b9a', backgroundColor: '#fff8f0', color: '#2d2d2d', borderRadius: '12px' }} elevation={1}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 2, flexWrap: 'wrap', mb: 3 }}>
        <Box>
          <Typography variant="h5" sx={{ mb: 0.5, color: '#4a148c', fontWeight: 700 }}>Employee Management</Typography>
          <Typography variant="body2" sx={{ color: '#444' }}>Add, view, and manage employee records</Typography>
        </Box>
        <Typography variant="subtitle1" sx={{ color: '#333', fontWeight: 700 }}>Total Employees: {state.employees.length}</Typography>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <Box component="form" sx={{ p: 3, border: '2px solid #6a1b9a', borderRadius: '10px', backgroundColor: '#FFC0CB', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', transition: 'box-shadow 0.18s ease' }} onSubmit={(e) => { e.preventDefault(); handleAdd(); }}>
          <Typography variant="subtitle1" sx={{ mb: 2, color: '#4a148c', fontWeight: 700 }}>Add Employee</Typography>

          <TextField
            inputRef={firstInputRef}
            id="empId"
            label="Employee ID"
            placeholder="EMP001"
            value={empIdInput}
            onChange={(e) => setEmpIdInput(e.target.value.toUpperCase())}
            size="small"
            fullWidth
            sx={{ mb: 2, '& .MuiOutlinedInput-root': { backgroundColor: '#fff' }, '& .MuiOutlinedInput-root.Mui-focused fieldset': { borderColor: '#6a1b9a', boxShadow: '0 0 0 3px rgba(106,27,154,0.1)' } }}
            error={!!errors.empId}
            helperText={errors.empId || 'Leave empty to auto-generate'}
            inputProps={{ maxLength: 6, 'aria-label': 'Employee ID in format EMP001' }}
          />

          <TextField
            id="empName"
            label="Employee Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            size="small"
            fullWidth
            sx={{ mb: 2, '& .MuiOutlinedInput-root': { backgroundColor: '#fff' }, '& .MuiOutlinedInput-root.Mui-focused fieldset': { borderColor: '#6a1b9a', boxShadow: '0 0 0 3px rgba(106,27,154,0.1)' } }}
            error={!!errors.name}
            helperText={errors.name}
            inputProps={{ 'aria-label': 'Employee full name' }}
          />

          <TextField
            id="empDept"
            label="Department / Role"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            size="small"
            fullWidth
            sx={{ mb: 2, '& .MuiOutlinedInput-root': { backgroundColor: '#fff' }, '& .MuiOutlinedInput-root.Mui-focused fieldset': { borderColor: '#6a1b9a', boxShadow: '0 0 0 3px rgba(106,27,154,0.1)' } }}
            inputProps={{ 'aria-label': 'Department or role' }}
          />

          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mt: 2 }}>
            <Button variant="contained" color="primary" onClick={handleAdd} disabled={!isFormValid()} aria-label="Add employee" sx={{ textTransform: 'none', fontWeight: 600 }}>Add Employee</Button>
            <Button variant="outlined" onClick={() => { setEmpIdInput(''); setName(''); setDepartment(''); setErrors({}); if (firstInputRef.current) firstInputRef.current.focus(); }} sx={{ textTransform: 'none', fontWeight: 600 }}>Reset</Button>
          </Box>
        </Box>

        <Box sx={{ p: 3, border: '2px solid #6a1b9a', borderRadius: '10px', backgroundColor: '#e8f5e9', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
          <Typography variant="subtitle1" sx={{ mb: 2, color: '#4a148c', fontWeight: 700 }}>Employee List</Typography>

          {state.employees.length === 0 ? (
            <Box sx={{ py: 4, textAlign: 'center', color: '#888' }}>No employees yet. Use the form above to add new employee records.</Box>
          ) : (
            <Table aria-label="Employees table" size="small">
              <TableHead>
                <TableRow sx={{ backgroundColor: '#fff' }}>
                  <TableCell sx={{ fontWeight: 700, color: '#333', borderBottom: '2px solid #e0e0e0', paddingBottom: 1.5 }}>Employee ID</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#333', borderBottom: '2px solid #e0e0e0', paddingBottom: 1.5 }}>Name</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#333', borderBottom: '2px solid #e0e0e0', paddingBottom: 1.5 }}>Department</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#333', borderBottom: '2px solid #e0e0e0', paddingBottom: 1.5 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {state.employees.map(emp => (
                  <TableRow key={emp.id} hover sx={{ '&:hover td': { borderColor: '#6a1b9a' }, td: { borderBottom: '1px solid #e0e0e0', paddingY: 1.25 }, transition: 'all 0.12s ease' }}>
                    <TableCell>{formatEmpId(emp.id)}</TableCell>
                    <TableCell>{emp.name}</TableCell>
                    <TableCell>{emp.department || '-'}</TableCell>
                    <TableCell>
                      <IconButton aria-label={`delete-${emp.id}`} onClick={() => handleDelete(emp.id)}>
                        <span role="img" aria-label="delete">🗑️</span>
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Box>
      </Box>

      <Snackbar open={successOpen} autoHideDuration={3000} onClose={() => setSuccessOpen(false)}>
        <Alert onClose={() => setSuccessOpen(false)} severity="success" sx={{ width: '100%' }}>
          Employee added successfully
        </Alert>
      </Snackbar>
    </Paper>
  );
}

export default EmployeeList;
