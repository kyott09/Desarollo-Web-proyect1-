'use client';

import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Skeleton,
  Alert,
} from '@mui/material';

/**
 * Componente Card para mostrar información del resultado
 * 
 * @param {Object} data - Datos a mostrar
 * @param {boolean} loading - Estado de carga
 * @param {string} error - Mensaje de error
 */
export default function ResultCard({ data, loading, error }) {
  if (loading) {
    return (
      <Card sx={{ marginTop: 3 }}>
        <Skeleton variant="rectangular" width="100%" height={200} />
        <CardContent>
          <Skeleton variant="text" width="80%" />
          <Skeleton variant="text" width="60%" />
          <Skeleton variant="text" width="100%" height={100} />
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ marginTop: 3 }}>
        <Typography variant="h6">Error en la búsqueda</Typography>
        <Typography variant="body2">{error}</Typography>
      </Alert>
    );
  }

  if (!data) {
    return null;
  }

  // Adaptable según la estructura de datos de la API
  const title = data.name || data.title || data.Title || 'Sin título';
  const image =
    data.image?.medium ||
    data.poster_path ||
    data.Poster ||
    'https://via.placeholder.com/300x450?text=Sin+imagen';
  const description =
    data.summary ||
    data.overview ||
    data.Plot ||
    'No hay descripción disponible';

  // Limpiar HTML tags si existen
  const cleanDescription = description.replace(/<[^>]*>/g, '');

  return (
    <Card sx={{ marginTop: 3, maxWidth: 500 }}>
      <CardMedia
        component="img"
        height="300"
        image={image}
        alt={title}
        sx={{ objectFit: 'cover' }}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {title}
        </Typography>

        <Box sx={{ marginTop: 2 }}>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
            }}
          >
            {cleanDescription}
          </Typography>
        </Box>

        {/* Información adicional si existe */}
        {data.premiered && (
          <Typography variant="caption" display="block" sx={{ marginTop: 2 }}>
            <strong>Fecha de estreno:</strong> {data.premiered}
          </Typography>
        )}
        {data.status && (
          <Typography variant="caption" display="block">
            <strong>Estado:</strong> {data.status}
          </Typography>
        )}
        {(data.rating?.average || data.imdbRating) && (
          <Typography variant="caption" display="block">
            <strong>Calificación:</strong> {data.rating?.average || data.imdbRating}
            /10
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}
