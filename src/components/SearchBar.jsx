import { Box, TextField } from "@mui/material";
import { Search } from "lucide-react";
import { useGithub } from "../context/GithubContext";
import { useEffect, useRef, useState } from "react";
import { useDebounce } from "../hooks/useDebounce";

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 500);
  const { fetchUser } = useGithub();
  const previousSearch = useRef("");

  useEffect(() => {
    if (debouncedSearch && debouncedSearch !== previousSearch.current) {
      previousSearch.current = debouncedSearch;
      fetchUser(debouncedSearch);
    }
  }, [debouncedSearch, fetchUser]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      fetchUser(searchTerm);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mb: 4 }}>
      <TextField
        fullWidth
        variant="outlined"
        placeholder="Enter GitHub username (e.g., octocat)"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        InputProps={{
          startAdornment: (
            <Search size={20} style={{ marginRight: 8, opacity: 0.6 }} />
          ),
          sx: {
            borderRadius: 3,
            bgcolor: "background.paper",
            "& fieldset": { border: "2px solid", borderColor: "divider" },
            "&:hover fieldset": { borderColor: "primary.main" },
            "&.Mui-focused fieldset": { borderColor: "primary.main" },
          },
        }}
      />
    </Box>
  );
};
export default SearchBar;
