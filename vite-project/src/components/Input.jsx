import { useState } from "react";
import { TextField, Button, Box } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

const Input = ({ onSearch }) => {
  const [value, setValue] = useState("");

  const handleSearch = () => {
    if (value.trim()) {
      onSearch(value.trim().toLowerCase());
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        alignItems: "center",
        border: "2px solid #3b82f6",
        borderRadius: "12px",
        padding: "16px 20px",
        position: "relative",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: "-12px",
          left: "16px",
          backgroundColor: "#111827",
          padding: "0 8px",
          color: "#3b82f6",
          fontSize: "13px",
          fontFamily: "'Press Start 2P', monospace",
          letterSpacing: "1px",
        }}
      >
        Pokemon
      </Box>
      <TextField
        fullWidth
        variant="standard"
        placeholder="pikachu"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        InputProps={{
          disableUnderline: true,
          style: {
            color: "#f9fafb",
            fontSize: "16px",
            fontFamily: "'Press Start 2P', monospace",
          },
        }}
        sx={{
          "& input::placeholder": {
            color: "#6b7280",
            opacity: 1,
          },
        }}
      />
      <Button
        variant="contained"
        onClick={handleSearch}
        startIcon={<SearchIcon />}
        sx={{
          backgroundColor: "#3b82f6",
          fontFamily: "'Press Start 2P', monospace",
          fontSize: "10px",
          padding: "10px 20px",
          borderRadius: "8px",
          whiteSpace: "nowrap",
          "&:hover": {
            backgroundColor: "#2563eb",
          },
        }}
      >
        BUSCAR
      </Button>
    </Box>
  );
};

export default Input;