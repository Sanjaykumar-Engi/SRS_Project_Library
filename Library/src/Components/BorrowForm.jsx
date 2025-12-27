import React, { useState, useContext, useEffect } from "react";
import {
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Snackbar,
  Alert,
  Grid,
} from "@mui/material";
import { GlobalContext } from "./Context/GlobalContext";

function BorrowForm() {
  const { state, dispatch } = useContext(GlobalContext);

  const [employeeId, setEmployeeId] = useState("");
  const [resourceId, setResourceId] = useState("");
  const [actionType, setActionType] = useState("borrow");
  const [errors, setErrors] = useState({});
  const [successOpen, setSuccessOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  /* 🔁 Auto-fill from Resource Dashboard */
  useEffect(() => {
    if (state.selectedResourceId) {
      setResourceId(state.selectedResourceId.id.toString());
    }
  }, [state.selectedResourceId]);

  /* ✅ Validation */
  const validateForm = () => {
    const errs = {};

    const empNum = parseInt(employeeId.replace("EMP", ""), 10);
    if (!employeeId || isNaN(empNum)) {
      errs.employeeId = "Valid Employee ID required";
    } else if (!state.employees.some((e) => e.id === empNum)) {
      errs.employeeId = "Employee not found";
    }

    const resNum = parseInt(resourceId, 10);
    if (!resourceId || isNaN(resNum)) {
      errs.resourceId = "Valid Resource ID required";
    } else if (!state.resources.some((r) => r.id === resNum)) {
      errs.resourceId = "Resource not found";
    } else if (actionType === "borrow") {
      const resource = state.resources.find(r => r.id === resNum);
      if (resource && (resource.stock === 0 || resource.stock === undefined)) {
        errs.resourceId = "❌ No copies available for borrowing";
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  /* 🚀 Submit */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const empNum = parseInt(employeeId.replace("EMP", ""), 10);
    const resNum = parseInt(resourceId, 10);

    if (actionType === "borrow") {
      dispatch({
        type: "BORROW_RESOURCE",
        payload: { employeeId: empNum, resourceId: resNum },
      });
      setSuccessMessage("📗 Resource borrowed successfully");
    } else {
      dispatch({
        type: "RETURN_RESOURCE",
        payload: { employeeId: empNum, resourceId: resNum },
      });
      setSuccessMessage("📘 Resource returned successfully");
    }

    setEmployeeId("");
    setResourceId("");
    setActionType("borrow");
    setErrors({});
    setSuccessOpen(true);
  };

  // Get current resource info for display
  const currentResource = resourceId 
    ? state.resources.find(r => r.id === parseInt(resourceId))
    : null;

  const canBorrow = currentResource && currentResource.stock > 0;
  const isFormValid = employeeId && resourceId && Object.keys(errors).length === 0;

  return (
    <Paper
      sx={{
        maxWidth: 900,
        mx: "auto",
        mt: 4,
        p: 4,
        borderRadius: 3,
        background:
          "linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)",
      }}
      elevation={4}
    >
      <Typography
        variant="h5"
        sx={{ mb: 3, fontWeight: 700, color: "#0d47a1" }}
      >
        📦 Borrow / Return Resource
      </Typography>

      <Box component="form" onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          {/* Employee ID */}
          <Grid item xs={12} sm={6}>
            <TextField
              label="Employee ID"
              value={employeeId}
              fullWidth
              size="small"
              error={!!errors.employeeId}
              helperText={errors.employeeId}
              onChange={(e) =>
                setEmployeeId(e.target.value.toUpperCase())
              }
              sx={{
                background:
                  "linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%)",
              }}
            />
          </Grid>

          {/* Resource ID */}
          <Grid item xs={12} sm={6}>
            <TextField
              label="Resource ID"
              value={resourceId}
              fullWidth
              size="small"
              error={!!errors.resourceId}
              helperText={errors.resourceId}
              onChange={(e) => setResourceId(e.target.value)}
              sx={{
                background:
                  "linear-gradient(135deg, #f3e5f5 0%, #e1bee7 100%)",
              }}
            />
            {currentResource && (
              <Typography variant="caption" sx={{ display: "block", mt: 1, color: "#666" }}>
                📖 {currentResource.title || "Unknown"} • Stock: {currentResource.stock || 0}
              </Typography>
            )}
          </Grid>

          {/* Action Type */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth size="small">
              <InputLabel>Action</InputLabel>
              <Select
                value={actionType}
                label="Action"
                onChange={(e) => setActionType(e.target.value)}
                sx={{
                  background:
                    "linear-gradient(135deg, #fce4ec 0%, #f8bbd0 100%)",
                }}
              >
                <MenuItem value="borrow">Borrow</MenuItem>
                <MenuItem value="return">Return</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>

        {/* Buttons */}
        <Box sx={{ display: "flex", gap: 2, mt: 4 }}>
          <Button
            type="submit"
            variant="contained"
            disabled={!isFormValid || (actionType === "borrow" && !canBorrow)}
            sx={{
              flex: 1,
              fontWeight: 700,
              background:
                "linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)",
              boxShadow: "0 4px 12px rgba(46, 204, 113, 0.2)",
              "&:hover:not(:disabled)": {
                background:
                  "linear-gradient(135deg, #27ae60 0%, #1e8449 100%)",
                boxShadow: "0 6px 16px rgba(46, 204, 113, 0.3)",
              },
              "&:disabled": {
                background: "#ccc",
                boxShadow: "none",
                color: "#999",
              },
            }}
          >
            {actionType === "borrow" ? "Borrow" : "Return"}
          </Button>

          <Button
            variant="outlined"
            sx={{
              flex: 1,
              fontWeight: 700,
              color: "#c62828",
              borderColor: "#c62828",
              backgroundColor: "#ffebee",
              "&:hover": {
                backgroundColor: "#ffcdd2",
                borderColor: "#8b0000",
              },
            }}
            onClick={() => {
              setEmployeeId("");
              setResourceId("");
              setErrors({});
            }}
          >
            Reset
          </Button>
        </Box>
      </Box>

      <Snackbar
        open={successOpen}
        autoHideDuration={3000}
        onClose={() => setSuccessOpen(false)}
      >
        <Alert severity="success">{successMessage}</Alert>
      </Snackbar>
    </Paper>
  );
}

export default BorrowForm;
