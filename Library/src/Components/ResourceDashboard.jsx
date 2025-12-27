import { useContext, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { GlobalContext } from "./Context/GlobalContext";

import {
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Grid,
  TablePagination,
  Chip,
} from "@mui/material";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import PersonIcon from "@mui/icons-material/Person";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import SearchIcon from "@mui/icons-material/Search";
import HomeIcon from "@mui/icons-material/Home";
import "./ResourceDashboard.css";

function ResourceDashboard() {
  const { state, dispatch } = useContext(GlobalContext);
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [sortBy, setSortBy] = useState("title");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const totalResources = state.resources.length;
  const totalInitialCopies = state.resources.reduce((s, r) => s + (r.initialStock || 0), 0);
  const totalAvailableCopies = state.resources.reduce((s, r) => s + (r.stock || 0), 0);
  const totalBorrowedCopies = totalInitialCopies - totalAvailableCopies;
  const totalEmployeesBorrowed = new Set(state.borrowHistory.map(b => b.employeeId)).size;

  const borrowedCountMap = useMemo(() => {
    const m = {};
    state.resources.forEach(r => { m[r.id] = (r.initialStock || 0) - (r.stock || 0); });
    return m;
  }, [state.resources]);

    const filteredResources = useMemo(() => {
      const term = (searchTerm || "").trim().toLowerCase();
      const isCode = /^[A-Za-z]{3}\d{3}$/.test((searchTerm || "").toUpperCase());
      return state.resources.filter(resource => {
        if (!term) return !categoryFilter || resource.category === categoryFilter;
        if (isCode && resource.code) return resource.code.toLowerCase() === term && (!categoryFilter || resource.category === categoryFilter);
        const matches = (resource.title || "").toLowerCase().includes(term) || (resource.author || "").toLowerCase().includes(term);
        return matches && (!categoryFilter || resource.category === categoryFilter);
      });
    }, [state.resources, searchTerm, categoryFilter]);

    const sortedResources = useMemo(() => {
      const arr = [...filteredResources];
      if (sortBy === "title") arr.sort((a,b) => (a.title||"").localeCompare(b.title||""));
      if (sortBy === "borrowed-desc") arr.sort((a,b) => (borrowedCountMap[b.id]||0) - (borrowedCountMap[a.id]||0));
      if (sortBy === "borrowed-asc") arr.sort((a,b) => (borrowedCountMap[a.id]||0) - (borrowedCountMap[b.id]||0));
      return arr;
    }, [filteredResources, sortBy, borrowedCountMap]);

    const paginatedResources = sortedResources.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

    const handleChangePage = (e, newPage) => setPage(newPage);
    const handleChangeRowsPerPage = (e) => { setRowsPerPage(parseInt(e.target.value,10)); setPage(0); };

    return (
      <div className="resource-dashboard-container">
        <nav className="top-nav"><div className="nav-brand"></div></nav>
        <Paper className="resource-dashboard" sx={{ padding: 4, margin: '20px auto', maxWidth: 1400 }}>
          <Typography variant="h4" className="title">Resource Dashboard</Typography>

          <Typography variant="h6" sx={{ mb: 2, color: '#4a148c', fontWeight: 700 }}>Resource Overview</Typography>
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{borderRadius:2, boxShadow:'0 8px 20px rgba(74, 20, 140, 0.12)', background: 'linear-gradient(135deg, #e1d5e7 0%, #ce93d8 100%)'}}>
                <CardContent sx={{textAlign:'center'}}>
                  <LibraryBooksIcon sx={{fontSize:40, color:'#6a1b9a', mb: 1}} />
                  <Typography variant="subtitle2" sx={{color:'#4a148c', fontWeight:600}}>Total Resources</Typography>
                  <Typography variant="h4" sx={{fontWeight:800, color:'#2d0a54'}}>{totalResources}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{borderRadius:2, boxShadow:'0 8px 20px rgba(46, 204, 113, 0.12)', background: 'linear-gradient(135deg, #c8e6c9 0%, #81c784 100%)'}}>
                <CardContent sx={{textAlign:'center'}}>
                  <CheckCircleIcon sx={{fontSize:40, color:'#2e7d32', mb: 1}} />
                  <Typography variant="subtitle2" sx={{color:'#1b5e20', fontWeight:600}}>Available Copies</Typography>
                  <Typography variant="h4" sx={{fontWeight:800, color:'#0d3717'}}>{totalAvailableCopies}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{borderRadius:2, boxShadow:'0 8px 20px rgba(231, 76, 60, 0.12)', background: 'linear-gradient(135deg, #ffcdd2 0%, #ef5350 100%)'}}>
                <CardContent sx={{textAlign:'center'}}>
                  <LocalOfferIcon sx={{fontSize:40, color:'#c62828', mb: 1}} />
                  <Typography variant="subtitle2" sx={{color:'#b71c1c', fontWeight:600}}>Borrowed Copies</Typography>
                  <Typography variant="h4" sx={{fontWeight:800, color:'#660000'}}>{totalBorrowedCopies}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{borderRadius:2, boxShadow:'0 8px 20px rgba(52, 152, 219, 0.12)', background: 'linear-gradient(135deg, #bbdefb 0%, #42a5f5 100%)'}}>
                <CardContent sx={{textAlign:'center'}}>
                  <PersonIcon sx={{fontSize:40, color:'#1565c0', mb: 1}} />
                  <Typography variant="subtitle2" sx={{color:'#0d47a1', fontWeight:600}}>Employees Borrowed</Typography>
                  <Typography variant="h4" sx={{fontWeight:800, color:'#051a5f'}}>{totalEmployeesBorrowed}</Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Typography variant="h6" sx={{ mb: 1, color: '#4a148c', fontWeight: 700 }}>Resource List Preview</Typography>

          <Box sx={{display:'flex', gap:2, mb:2, flexWrap:'wrap', alignItems:'center'}}>
            <TextField
              size="small"
              placeholder="Search title, author or code (e.g., COMP001)"
              value={searchTerm}
              onChange={(e)=>{ setSearchTerm(e.target.value); setPage(0); }}
              InputProps={{startAdornment: <SearchIcon sx={{mr:1,color:'#1565c0'}}/>}}
              sx={{minWidth:260, background:'linear-gradient(90deg,#e3f2fd 0%, #bbdefb 100%)', borderRadius:1.5, '& .MuiOutlinedInput-root': {borderColor: '#1565c0'}}}
            />
            <FormControl size="small" sx={{minWidth:160}}>
              <InputLabel sx={{color:'#2e7d32'}}>Category</InputLabel>
              <Select value={categoryFilter} label="Category" onChange={(e)=>{setCategoryFilter(e.target.value); setPage(0);}} sx={{'& .MuiOutlinedInput-notchedOutline': {borderColor:'#2e7d32'}}}>
                <MenuItem value="">All Categories</MenuItem>
                <MenuItem value="Computer Books">Computer Books</MenuItem>
                <MenuItem value="Fiction">Fiction</MenuItem>
                <MenuItem value="Fantasy">Fantasy</MenuItem>
                <MenuItem value="Non-Fiction">Non-Fiction</MenuItem>
                <MenuItem value="Science">Science</MenuItem>
              </Select>
            </FormControl>
            <FormControl size="small" sx={{minWidth:180}}>
              <InputLabel sx={{color:'#c2185b'}}>Sort By</InputLabel>
              <Select value={sortBy} label="Sort By" onChange={(e)=>setSortBy(e.target.value)} sx={{'& .MuiOutlinedInput-notchedOutline': {borderColor:'#c2185b'}}}>
                <MenuItem value="title">Title (A-Z)</MenuItem>
                <MenuItem value="borrowed-desc">Most Borrowed</MenuItem>
                <MenuItem value="borrowed-asc">Least Borrowed</MenuItem>
              </Select>
            </FormControl>
          </Box>

          <TableContainer sx={{ border: '2px solid #6a1b9a', borderRadius: '10px', mb:3, boxShadow:'0 2px 8px rgba(0,0,0,0.1)', background: 'linear-gradient(90deg,#fff5f5 0%, #fdecea 100%)' }}>
            {paginatedResources.length === 0 ? (
              <Box sx={{p:3, textAlign:'center'}}><Typography sx={{color:'#666'}}>No resources found.</Typography></Box>
            ) : (
              <>
                <Table stickyHeader>
                  <TableHead>
                    <TableRow sx={{backgroundColor:'#f3e5f5'}}>
                      <TableCell sx={{fontWeight:700, color:'#4a148c'}}>Book Title</TableCell>
                      <TableCell sx={{fontWeight:700, color:'#4a148c'}}>Author</TableCell>
                      <TableCell sx={{fontWeight:700, color:'#4a148c'}}>Category</TableCell>
                      <TableCell align="right" sx={{fontWeight:700, color:'#4a148c'}}>Available</TableCell>
                      <TableCell align="right" sx={{fontWeight:700, color:'#4a148c'}}>Borrowed</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {paginatedResources.map((resource, idx) => {
                      const borrowedCount = borrowedCountMap[resource.id] || 0;
                      const isLowStock = (resource.stock || 0) < 5 && (resource.stock || 0) > 0;
                      const rowBg = idx % 2 === 0 ? '#ffffff' : '#fbfbfd';
                      return (
                        <TableRow key={resource.id} onClick={() => { dispatch({ type: 'SET_SELECTED_RESOURCE', payload: {resource, employeeId: state.loggedInEmployeeId||"EMP001" } }); navigate("/borrow"); }} sx={{'&:hover':{backgroundColor:'#e8f5e9'}, backgroundColor:rowBg, cursor:'pointer', borderBottom:'1px solid #eee', transition:'all 0.2s ease'}}>
                          <TableCell sx={{color:'#333', fontWeight:500}}>
                            <em>{resource.title}</em>
                            <div style={{fontSize:12, color:'#888'}}>{resource.code}</div>
                          </TableCell>
                          <TableCell sx={{color:'#555'}}>{resource.author || 'Unknown'}</TableCell>
                          <TableCell sx={{color:'#555'}}>{resource.category || 'N/A'}</TableCell>
                          <TableCell align="right"><Chip label={resource.stock ?? 0} color={isLowStock ? 'warning' : 'success'} variant="outlined" size="small" /></TableCell>
                          <TableCell align="right" sx={{color:'#c62828', fontWeight:700, fontSize:'1.1em'}}>{borrowedCount}</TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
                <TablePagination rowsPerPageOptions={[5,10,25]} component="div" count={sortedResources.length} rowsPerPage={rowsPerPage} page={page} onPageChange={handleChangePage} onRowsPerPageChange={handleChangeRowsPerPage} SelectProps={{ sx: { backgroundColor: '#2ecc71', color: '#fff', borderRadius:1 } }} />
              </>
            )}
          </TableContainer>

          <Box sx={{display:'flex', gap:2, justifyContent:'center', mt:3}}>
            <Button variant="contained" onClick={() => navigate('/resources')} sx={{ textTransform:'none', fontWeight:700, px:4, background:'linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)', boxShadow:'0 4px 12px rgba(46, 204, 113, 0.2)', '&:hover':{background:'linear-gradient(135deg, #27ae60 0%, #1e8449 100%)', boxShadow:'0 6px 16px rgba(46, 204, 113, 0.3)'} }}>📚 View Resource List</Button>
            <Button variant="outlined" onClick={() => navigate('/')} startIcon={<HomeIcon />} sx={{ textTransform:'none', fontWeight:700, px:4, borderColor:'#6a1b9a', color:'#6a1b9a', background:'#f3e5f5', '&:hover':{borderColor:'#4a148c', backgroundColor:'#e1d5e7', boxShadow:'0 4px 12px rgba(106, 27, 154, 0.15)'} }}>Return to Home</Button>
          </Box>
        </Paper>
      </div>
    );
  }

  export default ResourceDashboard;
