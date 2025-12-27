import React, { useContext, useState, useRef, useEffect } from "react";
import { GlobalContext } from "./Context/GlobalContext";
import { Box, TextField, Button, Typography, Paper, Select, MenuItem, FormControl, InputLabel, TextareaAutosize, Snackbar, Alert, Grid } from "@mui/material";

const AddEmployeePage = () => {
  const { state, dispatch } = useContext(GlobalContext);
  const [formData, setFormData] = useState({
    empId: "",
    name: "",
    email: "",
    phone: "",
    role: "",
    dateOfJoining: "",
    dateOfBirth: "",
    gender: "",
    bloodGroup: "",
    address: "",
    emergencyContactName: "",
    emergencyContactPhone: "",
    status: "Active",
  });

  const [errors, setErrors] = useState({});
  const [successOpen, setSuccessOpen] = useState(false);
  const firstInputRef = useRef(null);

  useEffect(() => {
    if (firstInputRef.current) firstInputRef.current.focus();
  }, []);

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhone = (phone) => /^\d{10}$/.test(phone.replace(/[^\d]/g, ""));

  const normalizeName = (raw) => {
    const cleaned = raw.replace(/\s+/g, " ").trim();
    return cleaned.split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(" ");
  };

  const validate = () => {
    const errs = {};
    const trimmedName = formData.name.trim();

    if (!trimmedName) errs.name = "Name is required.";
    if (!formData.email) errs.email = "Email is required.";
    else if (!validateEmail(formData.email)) errs.email = "Invalid email format.";

    if (!formData.phone) errs.phone = "Phone number is required.";
    else if (!validatePhone(formData.phone)) errs.phone = "Phone must be 10 digits.";

    if (!formData.role) errs.role = "Role/Department is required.";
    if (!formData.dateOfJoining) errs.dateOfJoining = "Date of Joining is required.";
    if (!formData.dateOfBirth) errs.dateOfBirth = "Date of Birth is required.";
    if (!formData.gender) errs.gender = "Gender is required.";
    if (!formData.bloodGroup) errs.bloodGroup = "Blood Group is required.";
    if (!formData.address) errs.address = "Address is required.";
    if (!formData.emergencyContactName) errs.emergencyContactName = "Emergency Contact Name is required.";
    if (!formData.emergencyContactPhone) errs.emergencyContactPhone = "Emergency Contact Phone is required.";
    else if (!validatePhone(formData.emergencyContactPhone)) errs.emergencyContactPhone = "Phone must be 10 digits.";

    // Validate Employee ID if provided
    if (formData.empId) {
      if (!/^EMP\d{3}$/.test(formData.empId)) errs.empId = "ID must be in format EMP001.";
      else {
        const idNum = parseInt(formData.empId.replace("EMP", ""), 10);
        if (state.employees.some(e => e.id === idNum)) errs.empId = "Employee ID already exists.";
      }
    }

    // Check duplicate name
    const existsName = state.employees.some(e => e.name.toLowerCase() === trimmedName.toLowerCase());
    if (existsName) errs.name = "Employee name already exists.";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const isFormValid = () => {
    return (
      formData.name.trim() &&
      formData.email &&
      validateEmail(formData.email) &&
      formData.phone &&
      validatePhone(formData.phone) &&
      formData.role &&
      formData.dateOfJoining &&
      formData.dateOfBirth &&
      formData.gender &&
      formData.bloodGroup &&
      formData.address &&
      formData.emergencyContactName &&
      formData.emergencyContactPhone &&
      validatePhone(formData.emergencyContactPhone) &&
      (!formData.empId || (/^EMP\d{3}$/.test(formData.empId) && !state.employees.some(e => e.id === parseInt(formData.empId.replace("EMP", ""), 10))))
    );
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let finalValue = value;
    
    // For phone fields, only allow digits
    if (name === "phone" || name === "emergencyContactPhone") {
      finalValue = value.replace(/[^\d]/g, "");
    }
    
    setFormData(prev => ({ ...prev, [name]: finalValue }));
  };

  const handleSubmit = () => {
    if (!validate()) return;

    let newIdNum;
    if (formData.empId) {
      newIdNum = parseInt(formData.empId.replace("EMP", ""), 10);
    } else {
      const maxId = state.employees.reduce((m, e) => Math.max(m, e.id), 0);
      newIdNum = maxId + 1;
    }

    const normalized = normalizeName(formData.name);

    dispatch({
      type: "ADD_EMPLOYEE",
      payload: {
        id: newIdNum,
        name: normalized,
        email: formData.email,
        phone: formData.phone,
        role: formData.role,
        dateOfJoining: formData.dateOfJoining,
        dateOfBirth: formData.dateOfBirth,
        gender: formData.gender,
        bloodGroup: formData.bloodGroup,
        address: formData.address,
        emergencyContactName: formData.emergencyContactName,
        emergencyContactPhone: formData.emergencyContactPhone,
        status: formData.status,
      },
    });

    setFormData({
      empId: "",
      name: "",
      email: "",
      phone: "",
      role: "",
      dateOfJoining: "",
      dateOfBirth: "",
      gender: "",
      bloodGroup: "",
      address: "",
      emergencyContactName: "",
      emergencyContactPhone: "",
      status: "Active",
    });
    setErrors({});
    setSuccessOpen(true);
    if (firstInputRef.current) firstInputRef.current.focus();
  };

  return (
    <Paper sx={{ width: "95%", maxWidth: 1200, margin: "20px auto", padding: "28px", border: "2px solid #6a1b9a", backgroundColor: "#FFC0CB", borderRadius: "12px" }} elevation={1}>
      <Typography variant="h5" sx={{ mb: 3, color: "#4a148c", fontWeight: 700 }}>➕ Add Employee</Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {/* Personal Info Section */}
        <Box sx={{ p: 3, border: "2px solid #6a1b9a", borderRadius: "10px", backgroundColor: "#fff" }}>
          <Typography variant="h6" sx={{ mb: 2, color: "#4a148c", fontWeight: 700 }}>👤 Personal Information</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                inputRef={firstInputRef}
                label="Employee ID"
                placeholder="EMP001 (optional)"
                name="empId"
                value={formData.empId}
                onChange={(e) => handleInputChange({ target: { name: "empId", value: e.target.value.toUpperCase() } })}
                fullWidth
                size="small"
                error={!!errors.empId}
                helperText={errors.empId || "Leave empty to auto-generate"}
                inputProps={{ maxLength: 6 }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                fullWidth
                size="small"
                error={!!errors.name}
                helperText={errors.name}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                fullWidth
                size="small"
                error={!!errors.email}
                helperText={errors.email}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Phone Number"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                fullWidth
                size="small"
                error={!!errors.phone}
                helperText={errors.phone || "10 digits"}
                inputProps={{ maxLength: 10 }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Date of Birth"
                name="dateOfBirth"
                type="date"
                value={formData.dateOfBirth}
                onChange={handleInputChange}
                fullWidth
                size="small"
                error={!!errors.dateOfBirth}
                helperText={errors.dateOfBirth}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth size="small" error={!!errors.gender} sx={{ '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#6a1b9a' } }}>
                <InputLabel>Gender</InputLabel>
                <Select
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  label="Gender"
                  sx={{ minWidth: 120 }}
                >
                  <MenuItem value="">-- Select --</MenuItem>
                  <MenuItem value="Male">Male</MenuItem>
                  <MenuItem value="Female">Female</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                  <MenuItem value="Prefer not to say">Prefer not to say</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth variant="outlined" size="small" error={!!errors.bloodGroup} sx={{ '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#6a1b9a' } }}>
                <InputLabel>Blood Group</InputLabel>
                <Select
                  name="bloodGroup"
                  value={formData.bloodGroup}
                  onChange={handleInputChange}
                  label="Blood Group"
                  fullWidth
                  sx={{
                    width: '100%',
                    padding: 0,
                    '& .MuiSelect-select': {
                      whiteSpace: 'normal',
                      overflow: 'visible',
                      textOverflow: 'clip',
                      padding: '10px 12px',
                      display: 'block'
                    }
                  }}
                >
                  <MenuItem value="">-- Select --</MenuItem>
                  <MenuItem value="A+">A Positive (A+)</MenuItem>
                  <MenuItem value="A-">A Negative (A-)</MenuItem>
                  <MenuItem value="B+">B Positive (B+)</MenuItem>
                  <MenuItem value="B-">B Negative (B-)</MenuItem>
                  <MenuItem value="AB+">AB Positive (AB+)</MenuItem>
                  <MenuItem value="AB-">AB Negative (AB-)</MenuItem>
                  <MenuItem value="O+">O Positive (O+)</MenuItem>
                  <MenuItem value="O-">O Negative (O-)</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={12}>
              <TextField
                label="Address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                fullWidth
                multiline
                minRows={6}
                variant="outlined"
                size="small"
                error={!!errors.address}
                helperText={errors.address}
                sx={{
                  minHeight: "120px",
                  '& .MuiOutlinedInput-root': { alignItems: 'flex-start' },
                  '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#6a1b9a' }
                }}
              />
            </Grid>
          </Grid>
        </Box>

        {/* Job Info Section */}
        <Box sx={{ p: 3, border: "2px solid #6a1b9a", borderRadius: "10px", backgroundColor: "#fff" }}>
          <Typography variant="h6" sx={{ mb: 2, color: "#4a148c", fontWeight: 700 }}>💼 Job Information</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Role / Department"
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                fullWidth
                size="small"
                error={!!errors.role}
                helperText={errors.role}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Date of Joining"
                name="dateOfJoining"
                type="date"
                value={formData.dateOfJoining}
                onChange={handleInputChange}
                fullWidth
                size="small"
                error={!!errors.dateOfJoining}
                helperText={errors.dateOfJoining}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth size="small" error={!!errors.status}>
                <InputLabel>Status</InputLabel>
                <Select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  label="Status"
                >
                  <MenuItem value="Active">Active</MenuItem>
                  <MenuItem value="Inactive">Inactive</MenuItem>
                  <MenuItem value="On Leave">On Leave</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Box>

        {/* Contact Info Section */}
        <Box sx={{ p: 3, border: "2px solid #6a1b9a", borderRadius: "10px", backgroundColor: "#fff" }}>
          <Typography variant="h6" sx={{ mb: 2, color: "#4a148c", fontWeight: 700 }}>📞 Emergency Contact Information</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Emergency Contact Name"
                name="emergencyContactName"
                value={formData.emergencyContactName}
                onChange={handleInputChange}
                fullWidth
                size="small"
                error={!!errors.emergencyContactName}
                helperText={errors.emergencyContactName}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Emergency Contact Phone"
                name="emergencyContactPhone"
                value={formData.emergencyContactPhone}
                onChange={handleInputChange}
                fullWidth
                size="small"
                error={!!errors.emergencyContactPhone}
                helperText={errors.emergencyContactPhone || "10 digits"}
                inputProps={{ maxLength: 10 }}
              />
            </Grid>
          </Grid>
        </Box>

        {/* Action Buttons */}
        <Box sx={{ display: "flex", gap: 2, justifyContent: "center" }}>
          <Button
            variant="contained"
            color="primary"
            onClick={handleSubmit}
            disabled={!isFormValid()}
            sx={{ textTransform: "none", fontWeight: 700, px: 4 }}
          >
            Add Employee
          </Button>
          <Button
            variant="outlined"
            onClick={() => {
              setFormData({
                empId: "",
                name: "",
                email: "",
                phone: "",
                role: "",
                dateOfJoining: "",
                dateOfBirth: "",
                gender: "",
                bloodGroup: "",
                address: "",
                emergencyContactName: "",
                emergencyContactPhone: "",
                status: "Active",
              });
              setErrors({});
              if (firstInputRef.current) firstInputRef.current.focus();
            }}
            sx={{ textTransform: "none", fontWeight: 700, px: 4 }}
          >
            Reset
          </Button>
        </Box>
      </Box>

      <Snackbar open={successOpen} autoHideDuration={4000} onClose={() => setSuccessOpen(false)}>
        <Alert onClose={() => setSuccessOpen(false)} severity="success" sx={{ width: "100%" }}>
          ✓ Employee added successfully!
        </Alert>
      </Snackbar>
    </Paper>
  );
};

export default AddEmployeePage;