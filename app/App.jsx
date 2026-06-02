'use client';

import { useState } from 'react';
import { Container, Typography, Box } from '@mui/material';
import Input from './components/Input';
import ResultCard from './components/Card';
import { useFetch } from './hooks/useFetch';

/**
 * Componente principal de la aplicación
 * Orquesta la búsqueda de series de TV
 */
export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [url, setUrl] = useState('');

  // Usar el hook useFetch con la URL generada
  const { data, loading, error } = useFetch(url, [url]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    // API de TV Maze: https://www.tvmaze.com/api
    // Busca series de TV por nombre
    const apiUrl = `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(
      query
    )}`;
    setUrl(apiUrl);
  };

  // Obtener el primer resultado si es un array
  const result = Array.isArray(data) && data.length > 0 ? data[0].show : null;

  return (
    <Container maxWidth="sm" sx={{ paddingY: 4 }}>
      <Box sx={{ textAlign: 'center', marginBottom: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
          🎬 Buscador de Series
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Busca tu serie favorita
        </Typography>
      </Box>

      {/* Componente Input - maneja la búsqueda */}
      <Input onSearch={handleSearch} isLoading={loading} />

      {/* Componente Card - muestra los resultados */}
      <ResultCard data={result} loading={loading} error={error} />

      {/* Mensaje cuando no hay resultados */}
      {!loading && !error && searchQuery && !result && (
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{
            marginTop: 3,
            padding: 2,
            textAlign: 'center',
            backgroundColor: '#f5f5f5',
            borderRadius: 1,
          }}
        >
          No se encontraron resultados para "{searchQuery}"
        </Typography>
      )}
    </Container>
  );
}
