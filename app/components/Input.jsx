'use client';

import { TextField, Button, Box, CircularProgress } from '@mui/material';
import { useState } from 'react';

/**
 * Componente de entrada para búsqueda
 * 
 * @param {Function} onSearch - Callback cuando se realiza la búsqueda
 * @param {boolean} isLoading - Estado de carga
 */
export default function Input({ onSearch, isLoading }) {
  const [searchValue, setSearchValue] = useState('');

  const handleSearch = () => {
    if (searchValue.trim()) {
      onSearch(searchValue);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !isLoading) {
      handleSearch();
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        gap: 1,
        marginBottom: 3,
        flexWrap: 'wrap',
      }}
    >
      <TextField
        label="Buscar por nombre o ID"
        variant="outlined"
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        onKeyPress={handleKeyPress}
        disabled={isLoading}
        sx={{ flex: 1, minWidth: '250px' }}
        placeholder="Ej: Breaking Bad"
      />
      <Button
        variant="contained"
        color="primary"
        onClick={handleSearch}
        disabled={isLoading || !searchValue.trim()}
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          minWidth: '120px',
        }}
      >
        {isLoading ? (
          <CircularProgress size={24} color="inherit" />
        ) : (
          'Buscar'
        )}
      </Button>
    </Box>
  );
}
