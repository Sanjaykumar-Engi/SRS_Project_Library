import React, { useContext, useState } from "react";
import { GlobalContext } from "./Context/GlobalContext";
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Dialog,
  
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  TablePagination,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";

const EmployeeListPage = () => {
  const { state, dispatch } = useContext(GlobalContext);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [viewEmployee, setViewEmployee] = useState(null);

  const handleDeleteClick = (employee) => {
    setSelectedEmployee(employee);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    dispatch({ type: "REMOVE_EMPLOYEE", payload: { id: selectedEmployee.id } });
    setDeleteDialogOpen(false);
    setSelectedEmployee(null);
  };

  const handleViewClick = (employee) => {
    setViewEmployee(employee);
    setViewModalOpen(true);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const paginatedEmployees = state.employees.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Paper
      sx={{
        width: "95%",
        maxWidth: 1400,
        margin: "20px auto",
        padding: "28px",
        border: "2px solid #2e7d32",
        background: 'linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)',
        borderRadius: "12px",
      }}
      elevation={1}
    >
      <Typography variant="h5" sx={{ mb: 3, color: "#2e7d32", fontWeight: 700 }}>
        👥 Employee List
      </Typography>

      {state.employees.length === 0 ? (
        <Typography
          variant="body1"
          sx={{
            textAlign: "center",
            py: 4,
            color: "#666",
            fontSize: "16px",
          }}
        >
          📭 No employees found. Add your first employee to get started.
        </Typography>
      ) : (
        <>
          <Box sx={{p: 3, border: '2px solid #4caf50', borderRadius: '10px', background: 'linear-gradient(135deg, #f1f8f5 0%, #e8f5e9 100%)', mb: 2}}>
            <TableContainer
              sx={{
                border: "2px solid #2e7d32",
                borderRadius: "10px",
                backgroundColor: "#fff",
                overflow: "auto",
              }}
            >
            <Table stickyHeader>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#c8e6c9" }}>
                  <TableCell sx={{ fontWeight: 700, color: "#1b5e20" }}>
                    Employee ID
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#2e7d32" }}>
                    Name
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#2e7d32" }}>
                    Email
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#2e7d32" }}>
                    Phone
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#2e7d32" }}>
                    Department
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#2e7d32" }}>
                    Status
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#2e7d32" }}>
                    Date of Joining
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#2e7d32" }}>
                    Address
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#2e7d32" }}>
                    Emergency Contact
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#2e7d32" }}>
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedEmployees.map((emp) => (
                  <TableRow
                    key={emp.id}
                    sx={{
                      "&:hover": { backgroundColor: "#f5f5f5" },
                      borderBottom: "1px solid #ddd",
                    }}
                  >
                    <TableCell sx={{ color: "#555", fontWeight: 600 }}>
                      EMP{String(emp.id).padStart(3, "0")}
                    </TableCell>
                    <TableCell sx={{ color: "#333" }}>{emp.name}</TableCell>
                    <TableCell sx={{ color: "#333" }}>{emp.email}</TableCell>
                    <TableCell sx={{ color: "#333" }}>{emp.phone}</TableCell>
                    <TableCell sx={{ color: "#333" }}>{emp.role}</TableCell>
                    <TableCell>
                      <Typography
                        sx={{
                          display: "inline-block",
                          px: 1.5,
                          py: 0.5,
                          borderRadius: "20px",
                          fontSize: "12px",
                          fontWeight: 700,
                          backgroundColor:
                            emp.status === "Active"
                              ? "#c8e6c9"
                              : emp.status === "On Leave"
                              ? "#fff9c4"
                              : "#ffcdd2",
                          color:
                            emp.status === "Active"
                              ? "#2e7d32"
                              : emp.status === "On Leave"
                              ? "#f57f17"
                              : "#c62828",
                        }}
                      >
                        {emp.status}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ color: "#333" }}>
                      {emp.dateOfJoining}
                    </TableCell>
                    <TableCell sx={{ color: "#333", maxWidth: "150px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {emp.address}
                    </TableCell>
                    <TableCell sx={{ color: "#333" }}>
                      {emp.emergencyContactName} ({emp.emergencyContactPhone})
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: "flex", gap: 1 }}>
                        <IconButton
                          size="small"
                          onClick={() => handleViewClick(emp)}
                          title="View Details"
                          sx={{
                            color: "#6a1b9a",
                            "&:hover": { backgroundColor: "#f3e5f5" },
                          }}
                        >
                          <VisibilityIcon fontSize="small" />
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={() => handleDeleteClick(emp)}
                          title="Delete"
                          sx={{
                            color: "#d32f2f",
                            "&:hover": { backgroundColor: "#ffebee" },
                          }}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
            <TablePagination
              rowsPerPageOptions={[5, 10, 25]}
              component="div"
              count={state.employees.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              sx={{ mt: 2 }}
            />
          </Box>
        </>
      )}

      {/* View Details Modal */}
      <Dialog
        open={viewModalOpen}
        onClose={() => setViewModalOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 700, color: "#4a148c" }}>
          📋 Employee Details
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          {viewEmployee && (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Box>
                <Typography variant="caption" sx={{ fontWeight: 700, color: "#666" }}>
                  Employee ID
                </Typography>
                <Typography sx={{ color: "#333" }}>
                  EMP{String(viewEmployee.id).padStart(3, "0")}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" sx={{ fontWeight: 700, color: "#666" }}>
                  Name
                </Typography>
                <Typography sx={{ color: "#333" }}>{viewEmployee.name}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" sx={{ fontWeight: 700, color: "#666" }}>
                  Email
                </Typography>
                <Typography sx={{ color: "#333" }}>{viewEmployee.email}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" sx={{ fontWeight: 700, color: "#666" }}>
                  Phone
                </Typography>
                <Typography sx={{ color: "#333" }}>{viewEmployee.phone}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" sx={{ fontWeight: 700, color: "#666" }}>
                  Department
                </Typography>
                <Typography sx={{ color: "#333" }}>{viewEmployee.role}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" sx={{ fontWeight: 700, color: "#666" }}>
                  Date of Joining
                </Typography>
                <Typography sx={{ color: "#333" }}>
                  {viewEmployee.dateOfJoining}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" sx={{ fontWeight: 700, color: "#666" }}>
                  Date of Birth
                </Typography>
                <Typography sx={{ color: "#333" }}>
                  {viewEmployee.dateOfBirth}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" sx={{ fontWeight: 700, color: "#666" }}>
                  Gender
                </Typography>
                <Typography sx={{ color: "#333" }}>{viewEmployee.gender}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" sx={{ fontWeight: 700, color: "#666" }}>
                  Blood Group
                </Typography>
                <Typography sx={{ color: "#333" }}>
                  {viewEmployee.bloodGroup}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" sx={{ fontWeight: 700, color: "#666" }}>
                  Address
                </Typography>
                <Typography sx={{ color: "#333" }}>{viewEmployee.address}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" sx={{ fontWeight: 700, color: "#666" }}>
                  Emergency Contact Name
                </Typography>
                <Typography sx={{ color: "#333" }}>
                  {viewEmployee.emergencyContactName}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" sx={{ fontWeight: 700, color: "#666" }}>
                  Emergency Contact Phone
                </Typography>
                <Typography sx={{ color: "#333" }}>
                  {viewEmployee.emergencyContactPhone}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" sx={{ fontWeight: 700, color: "#666" }}>
                  Status
                </Typography>
                <Typography
                  sx={{
                    display: "inline-block",
                    px: 1.5,
                    py: 0.5,
                    borderRadius: "20px",
                    fontSize: "12px",
                    fontWeight: 700,
                    backgroundColor:
                      viewEmployee.status === "Active"
                        ? "#c8e6c9"
                        : viewEmployee.status === "On Leave"
                        ? "#fff9c4"
                        : "#ffcdd2",
                    color:
                      viewEmployee.status === "Active"
                        ? "#2e7d32"
                        : viewEmployee.status === "On Leave"
                        ? "#f57f17"
                        : "#c62828",
                  }}
                >
                  {viewEmployee.status}
                </Typography>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewModalOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle sx={{ fontWeight: 700, color: "#d32f2f" }}>
          ⚠️ Delete Employee
        </DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          {selectedEmployee && (
            <Typography sx={{ color: "#555" }}>
              Are you sure you want to delete <strong>{selectedEmployee.name}</strong> (
              EMP{String(selectedEmployee.id).padStart(3, "0")})?
            </Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setDeleteDialogOpen(false)}
            sx={{ textTransform: "none" }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleConfirmDelete}
            variant="contained"
            color="error"
            sx={{ textTransform: "none" }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default EmployeeListPage;
