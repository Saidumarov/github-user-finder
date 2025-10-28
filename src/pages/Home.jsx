import { Container, Box, Typography, IconButton } from "@mui/material";
import { Moon, Sun } from "lucide-react";
import { GitHub } from "@mui/icons-material";
import SearchBar from "../components/SearchBar";
import ProfileCard from "../components/ProfileCard";
import RepoList from "../components/RepoList";
import { useThemeContext } from "../context/ThemeContext";

const Home = () => {
  const { darkMode, toggleTheme } = useThemeContext();
  return (
    <>
      <Box sx={{ minHeight: "100vh", bgcolor: "background.default", py: 4 }}>
        <Container maxWidth="lg">
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            mb={4}
          >
            <Box display="flex" alignItems="center" gap={2}>
              <GitHub size={32} />
              <Typography
                variant="h4"
                sx={{
                  fontSize: { xs: "18px", sm: "22px", md: "26px" },
                }}
                fontWeight="bold"
              >
                GitHub User Finder
              </Typography>
            </Box>
            <IconButton onClick={toggleTheme} color="inherit">
              {darkMode ? <Sun /> : <Moon />}
            </IconButton>
          </Box>

          <SearchBar />
          <ProfileCard />
          <RepoList />
        </Container>
      </Box>
    </>
  );
};

export default Home;
