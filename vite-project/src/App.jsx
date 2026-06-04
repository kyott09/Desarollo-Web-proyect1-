import { useState } from "react";
import { Box, CircularProgress, Typography } from "@mui/material";
import Input from "./components/Input";
import PokemonCard from "./components/Card";
import useFetch from "./hooks/useFetch";

function App() {
  const [query, setQuery] = useState("");
  const [url, setUrl] = useState(null);

  const { data, loading, error } = useFetch(url);

  const handleSearch = (value) => {
    setQuery(value);
    setUrl(`https://pokeapi.co/api/v2/pokemon/${value}`);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#111827",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 20px",
        gap: 4,
      }}
    >
      {/* Title */}
      <Typography
        sx={{
          fontFamily: "'Press Start 2P', monospace",
          fontSize: { xs: "18px", md: "28px" },
          color: "#3b82f6",
          textShadow: "0 0 20px #3b82f688",
          letterSpacing: "4px",
          textAlign: "center",
        }}
      >
        POKÉDEX
      </Typography>

      {/* Input */}
      <Box sx={{ width: "100%", maxWidth: 500 }}>
        <Input onSearch={handleSearch} />
      </Box>

      {/* Loading */}
      {loading && (
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
          <CircularProgress sx={{ color: "#3b82f6" }} />
          <Typography
            sx={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "10px",
              color: "#6b7280",
            }}
          >
            Buscando...
          </Typography>
        </Box>
      )}

      {/* Error */}
      {error && !loading && (
        <Box
          sx={{
            border: "2px solid #ef4444",
            borderRadius: "12px",
            padding: "20px 32px",
            textAlign: "center",
          }}
        >
          <Typography
            sx={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "12px",
              color: "#ef4444",
              marginBottom: "8px",
            }}
          >
            ✗ ERROR
          </Typography>
          <Typography
            sx={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "9px",
              color: "#9ca3af",
            }}
          >
            "{query}" no encontrado
          </Typography>
        </Box>
      )}

      {/* Card */}
      {data && !loading && !error && <PokemonCard data={data} />}
    </Box>
  );
}

export default App;