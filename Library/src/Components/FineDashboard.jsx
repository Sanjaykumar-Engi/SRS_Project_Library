import React, { useContext } from "react";
import { GlobalContext } from "./Context/GlobalContext";
import { Paper, Table, TableBody, TableCell, TableHead, TableRow, Typography, Box, TableContainer, TablePagination } from "@mui/material";
import { useState } from "react";

function FineDashboard() {
  const { state } = useContext(GlobalContext);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // Calculate fines based on borrow history
  const fineData = state.borrowHistory.map(b => {
    const resource = state.resources.find(r => r.id === b.resourceId);
    const employee = state.employees.find(e => e.id === b.employeeId);
    return {
      ...b,
      employeeName: employee?.name || "Unknown",
      resourceName: resource?.title || resource?.name || `Resource #${b.resourceId}`,
      fine: !resource?.available ? 50 : 0 // $50 per day if not returned
    };
  });

  const totalFine = fineData.reduce((sum, f) => sum + f.fine, 0);
  const paginatedFines = fineData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Paper
      sx={{
        width: "95%",
        maxWidth: 1200,
        margin: "20px auto",
        padding: "28px",
        border: "2px solid #d32f2f",
        background: 'linear-gradient(135deg, #ffebee 0%, #ffcdd2 100%)',
        borderRadius: "12px",
      }}
      elevation={1}
    >
      <Typography variant="h5" sx={{ mb: 3, color: "#b71c1c", fontWeight: 700 }}>
        💰 Fine Dashboard
      </Typography>

      {/* Statistics Box */}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2, mb: 3 }}>
        <Box sx={{ p: 2, border: "2px solid #d32f2f", borderRadius: "10px", background: 'linear-gradient(135deg, #ffecb3 0%, #fdd835 100%)', textAlign: "center" }}>
          <Typography variant="body2" sx={{ color: "#b71c1c", mb: 1, fontWeight:600 }}>
            Total Pending Fines
          </Typography>
          <Typography variant="h4" sx={{ color: "#d32f2f", fontWeight: 700 }}>
            ₹{totalFine}
          </Typography>
        </Box>
        <Box sx={{ p: 2, border: "2px solid #d32f2f", borderRadius: "10px", background: 'linear-gradient(135deg, #c8e6c9 0%, #81c784 100%)', textAlign: "center" }}>
          <Typography variant="body2" sx={{ color: "#1b5e20", mb: 1, fontWeight:600 }}>
            Total Borrowing Records
          </Typography>
          <Typography variant="h4" sx={{ color: "#2e7d32", fontWeight: 700 }}>
            {fineData.length}
          </Typography>
        </Box>
      </Box>

      {fineData.length === 0 ? (
        <Typography
          variant="body1"
          sx={{
            textAlign: "center",
            py: 4,
            color: "#666",
            fontSize: "16px",
          }}
        >
          ✓ No pending fines! All resources returned successfully.
        </Typography>
      ) : (
        <>
          <TableContainer
            sx={{
              border: "2px solid #d32f2f",
              borderRadius: "10px",
              backgroundColor: "#fff",
              overflow: "auto",
            }}
          >
            <Table stickyHeader>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#ffcdd2" }}>
                  <TableCell sx={{ fontWeight: 700, color: "#b71c1c" }}>
                    Employee ID
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#b71c1c" }}>
                    Employee Name
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#b71c1c" }}>
                    Resource Name
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#b71c1c" }}>
                    Borrow Date
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#b71c1c", textAlign: "right" }}>
                    Fine Amount (₹)
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedFines.map((f, index) => (
                  <TableRow
                    key={index}
                    sx={{
                      "&:hover": { backgroundColor: "#f5f5f5" },
                      borderBottom: "1px solid #ddd",
                    }}
                  >
                    <TableCell sx={{ color: "#555", fontWeight: 600 }}>
                      EMP{String(f.employeeId).padStart(3, "0")}
                    </TableCell>
                    <TableCell sx={{ color: "#333" }}>{f.employeeName}</TableCell>
                    <TableCell sx={{ color: "#333" }}>{f.resourceName}</TableCell>
                    <TableCell sx={{ color: "#333" }}>{f.date}</TableCell>
                    <TableCell
                      sx={{
                        color: f.fine > 0 ? "#d32f2f" : "#2e7d32",
                        fontWeight: 700,
                        textAlign: "right",
                      }}
                    >
                      {f.fine > 0 ? `₹${f.fine}` : "Paid"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={fineData.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            sx={{ mt: 2 }}
          />
        </>
      )}
    </Paper>
  );
}

export default FineDashboard;
