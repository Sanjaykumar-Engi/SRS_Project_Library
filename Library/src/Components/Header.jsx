import React, { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Box, IconButton, Drawer, List, ListItem, ListItemButton, ListItemText, useMediaQuery, useTheme } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

const Header = () => {
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Resource Dashboard", path: "/dashboard" },
    { label: "Resource List", path: "/resources" },
    { label: "Employee Management", path: "/employees/list" },
    { label: "Borrow / Return", path: "/borrow" },
    { label: "Fine Dashboard", path: "/fines" },
  ];

  const isActive = (path) => location.pathname === path;

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box sx={{ width: 250 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", p: 2, backgroundColor: "#9b59b6" }}>
        <Typography variant="h6" sx={{ color: "white", fontWeight: 700 }}>Menu</Typography>
        <IconButton onClick={handleDrawerToggle} aria-label="close menu">
          <CloseIcon sx={{ color: "white" }} />
        </IconButton>
      </Box>
      <List>
        {navLinks.map((link, index) => (
          <ListItem key={index} disablePadding>
            <ListItemButton
              component={Link}
              to={link.path}
              onClick={handleDrawerToggle}
              sx={{
                backgroundColor: isActive(link.path) ? "rgba(155, 89, 182, 0.1)" : "transparent",
                borderLeft: isActive(link.path) ? "4px solid #9b59b6" : "4px solid transparent",
                paddingLeft: isActive(link.path) ? 1 : 2,
                "&:hover": {
                  backgroundColor: "rgba(155, 89, 182, 0.08)",
                },
              }}
            >
              <ListItemText primary={link.label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar
        position="sticky"
        sx={{
          backgroundColor: "#9b59b6",
          boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
          zIndex: 100,
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between", minHeight: "70px" }}>
          {/* Logo / System Name */}
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{
              fontWeight: 700,
              fontSize: { xs: "1rem", sm: "1.25rem" },
              color: "white",
              textDecoration: "none",
              letterSpacing: "0.5px",
              "&:hover": {
                opacity: 0.9,
              },
            }}
          >
            📚 Corporate Resource Library
          </Typography>

          {/* Desktop Navigation */}
          {!isMobile && (
            <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
              {navLinks.map((link, index) => (
                <Button
                  key={index}
                  component={Link}
                  to={link.path}
                  color="inherit"
                  sx={{
                    fontSize: "0.9rem",
                    fontWeight: isActive(link.path) ? 700 : 500,
                    borderBottom: isActive(link.path) ? "3px solid white" : "3px solid transparent",
                    borderRadius: 0,
                    paddingBottom: "3px",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      borderBottomColor: "white",
                      opacity: 0.9,
                    },
                  }}
                >
                  {link.label}
                </Button>
              ))}
            </Box>
          )}

          {/* Mobile Hamburger Menu */}
          {isMobile && (
            <IconButton
              color="inherit"
              aria-label="open navigation menu"
              onClick={handleDrawerToggle}
              sx={{ ml: "auto" }}
            >
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer anchor="left" open={mobileOpen} onClose={handleDrawerToggle}>
        {drawer}
      </Drawer>
    </>
  );
};

export default Header;
