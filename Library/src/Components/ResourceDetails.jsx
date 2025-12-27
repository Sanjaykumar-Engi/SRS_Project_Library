import React, { useContext, useState } from "react";
import { GlobalContext } from "./Context/GlobalContext";
import { Paper, Typography, TextField, Button, Card, CardContent, CardActions } from "@mui/material";

function ResourceDetails() {
  const { state } = useContext(GlobalContext);
  const [resourceId, setResourceId] = useState("");
  const [selectedResource, setSelectedResource] = useState(null);

  const handleSearch = () => {
    const resource = state.resources.find(r => r.id === parseInt(resourceId));
    setSelectedResource(resource || null);
  };

  return (
    <Paper sx={{ width: '60%', margin: '20px auto', padding: '20px' }}>
      <Typography variant="h5" gutterBottom>Resource Details</Typography>

      <TextField
        label="Enter Resource ID"
        value={resourceId}
        onChange={e => setResourceId(e.target.value)}
        fullWidth
        margin="normal"
      />
      <Button variant="contained" color="primary" onClick={handleSearch}>Search</Button>

      {selectedResource ? (
        <Card sx={{ marginTop: '20px' }}>
          <CardContent>
            <Typography variant="h6">ID: {selectedResource.id}</Typography>
            <Typography variant="h6">Name: {selectedResource.name}</Typography>
            <Typography variant="h6">Type: {selectedResource.type}</Typography>
            <Typography variant="h6">Availability: {selectedResource.available ? "Available" : "Not Available"}</Typography>
          </CardContent>
          <CardActions>
            {/* Add buttons if needed for borrow/return */}
          </CardActions>
        </Card>
      ) : resourceId ? (
        <Typography variant="body1" color="error" sx={{ marginTop: '20px' }}>
          Resource not found!
        </Typography>
      ) : null}
    </Paper>
  );
}

export default ResourceDetails;