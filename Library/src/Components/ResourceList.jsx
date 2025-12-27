import React, { useContext } from "react";
import { GlobalContext } from "./Context/GlobalContext";
import { Paper, List, ListItem, ListItemText, Typography, Box, Chip } from "@mui/material";

function ResourceList() {
  const { state } = useContext(GlobalContext);

  // Define category order and stock availability
  const categoryConfig = {
    'Computer Books': {
      order: 1,
      stock: 20,
      background: 'linear-gradient(180deg,#e8f5e9 0%,#c8e6c9 100%)',
      itemBackground: '#f3fbf4',
      borderColor: 'rgba(76,175,80,0.18)',
      chipColor: '#2e7d32',
      emoji: '1️⃣'
    },
    'Fiction': {
      order: 2,
      stock: 10,
      background: 'linear-gradient(180deg,#fffde7 0%,#fff9c4 100%)',
      itemBackground: '#fffbe0',
      borderColor: 'rgba(255,193,7,0.18)',
      chipColor: '#f57f17',
      emoji: '2️⃣'
    },
    'Fantasy': {
      order: 3,
      stock: 15,
      background: 'linear-gradient(180deg,#fff0f6 0%,#ffd6e7 100%)',
      itemBackground: '#fff6fb',
      borderColor: 'rgba(233,30,99,0.16)',
      chipColor: '#c2185b',
      emoji: '3️⃣'
    },
    'Non-Fiction': {
      order: 4,
      stock: 12,
      background: 'linear-gradient(180deg,#e8f3ff 0%,#d0e7ff 100%)',
      itemBackground: '#f3f9ff',
      borderColor: 'rgba(33,150,243,0.16)',
      chipColor: '#1565c0',
      emoji: '4️⃣'
    },
    'Science': {
      order: 5,
      stock: 18,
      background: 'linear-gradient(180deg,#f3e8ff 0%,#e8ddff 100%)',
      itemBackground: '#fbf6ff',
      borderColor: 'rgba(103,58,183,0.16)',
      chipColor: '#6a1b9a',
      emoji: '5️⃣'
    }
  };

  // Get unique categories and sort them by order
  const categories = Array.from(new Set(state.resources.map(r => r.category)))
    .sort((a, b) => (categoryConfig[a]?.order || 99) - (categoryConfig[b]?.order || 99));

  return (
    <Paper sx={{ width: '90%', maxWidth: 1200, margin: '20px auto', padding: 3, background: '#faf8f5', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 700, color: '#1a237e' }}>📚 Resource List</Typography>

      {categories.map(cat => {
        const config = categoryConfig[cat];
        const categoryResources = state.resources.filter(r => r.category === cat);
        
        return (
          <Box key={cat} sx={{ mb: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#1a237e' }}>
                {config?.emoji} {cat}
              </Typography>
              <Chip 
                label={`${config?.stock} copies per book`}
                sx={{ 
                  background: config?.chipColor,
                  color: '#fff',
                  fontWeight: 600,
                  height: 28
                }}
              />
            </Box>

            <Box sx={{
              border: '2px solid rgba(0,0,0,0.08)',
              borderRadius: 2,
              overflow: 'hidden',
              background: config?.background || '#fff'
            }}>
              <List disablePadding sx={{ maxHeight: 500, overflowY: 'auto' }}>
                {categoryResources.map((res, index) => (
                  <React.Fragment key={res.id}>
                    <ListItem 
                      sx={{ 
                        alignItems: 'flex-start', 
                        paddingY: 2.5,
                        paddingX: 3,
                        background: config?.itemBackground || '#fff', 
                        borderBottom: `1px solid ${config?.borderColor || 'rgba(0,0,0,0.06)'}`,
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          background: config?.background || '#fff',
                          transform: 'translateX(4px)'
                        }
                      }}
                    >
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'baseline', flexWrap: 'wrap' }}>
                            <Typography 
                              component="span" 
                              sx={{ 
                                fontWeight: 800,
                                color: config?.chipColor,
                                fontSize: '0.95rem',
                                minWidth: '80px'
                              }}
                            >
                              {res.code}
                            </Typography>
                            <Typography 
                              component="span" 
                              sx={{ 
                                fontStyle: 'italic',
                                fontWeight: 500,
                                color: '#1a237e',
                                fontSize: '1rem',
                                flex: 1
                              }}
                            >
                              {res.title}
                            </Typography>
                          </Box>
                        }
                        secondary={
                          <Box sx={{ mt: 1 }}>
                            <Typography 
                              component="span" 
                              sx={{ 
                                display: 'block', 
                                color: '#424242',
                                fontSize: '0.9rem',
                                fontWeight: 500
                              }}
                            >
                              {res.author}
                            </Typography>
                            <Box sx={{ mt: 0.5, display: 'flex', gap: 1 }}>
                              <Chip
                                label={`Stock: ${config?.stock} copies`}
                                size="small"
                                variant="outlined"
                                sx={{
                                  borderColor: config?.chipColor,
                                  color: config?.chipColor,
                                  fontWeight: 600,
                                  fontSize: '0.75rem'
                                }}
                              />
                            </Box>
                          </Box>
                        }
                      />
                    </ListItem>
                  </React.Fragment>
                ))}
              </List>
            </Box>
            
            <Typography 
              variant="body2" 
              sx={{ 
                mt: 1.5, 
                color: '#666',
                fontStyle: 'italic',
                fontSize: '0.85rem'
              }}
            >
              {categoryResources.length} books available in this category
            </Typography>
          </Box>
        );
      })}
    </Paper>
  );
}

export default ResourceList;
