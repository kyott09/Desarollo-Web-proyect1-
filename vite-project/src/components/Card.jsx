import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Chip,
} from "@mui/material";

const typeColors = {
  fire: "#ef4444",
  water: "#3b82f6",
  grass: "#22c55e",
  electric: "#eab308",
  psychic: "#a855f7",
  ice: "#67e8f9",
  dragon: "#7c3aed",
  dark: "#374151",
  fairy: "#f9a8d4",
  normal: "#9ca3af",
  fighting: "#b45309",
  flying: "#93c5fd",
  poison: "#a21caf",
  ground: "#92400e",
  rock: "#78716c",
  bug: "#65a30d",
  ghost: "#4c1d95",
  steel: "#64748b",
};

const PokemonCard = ({ data }) => {
  if (!data) return null;

  const image =
    data.sprites?.other?.["official-artwork"]?.front_default ||
    data.sprites?.front_default;

  const types = data.types?.map((t) => t.type.name) || [];
  const primaryType = types[0];
  const accentColor = typeColors[primaryType] || "#3b82f6";

  return (
    <Card
      sx={{
        backgroundColor: "#1f2937",
        borderRadius: "16px",
        border: `2px solid ${accentColor}`,
        maxWidth: 280,
        margin: "0 auto",
        boxShadow: `0 0 30px ${accentColor}44`,
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          backgroundColor: "#111827",
          display: "flex",
          justifyContent: "center",
          padding: "8px 0",
        }}
      >
        <CardMedia
          component="img"
          image={image}
          alt={data.name}
          sx={{ width: 160, height: 160, objectFit: "contain" }}
        />
      </Box>

      <CardContent sx={{ textAlign: "center", padding: "16px" }}>
        <Typography
          sx={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: "14px",
            color: "#f9fafb",
            textTransform: "uppercase",
            letterSpacing: "2px",
            marginBottom: "8px",
          }}
        >
          {data.name}
        </Typography>

        <Typography
          sx={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: "10px",
            color: "#9ca3af",
            marginBottom: "12px",
          }}
        >
          Altura: {data.height / 10}m
        </Typography>

        <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
          {types.map((type) => (
            <Chip
              key={type}
              label={type.toUpperCase()}
              size="small"
              sx={{
                backgroundColor: typeColors[type] || "#3b82f6",
                color: "#fff",
                fontFamily: "'Press Start 2P', monospace",
                fontSize: "8px",
                borderRadius: "6px",
              }}
            />
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};

export default PokemonCard;