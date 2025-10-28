import { useGithub } from "../context/GithubContext";
import {
  Box,
  Card,
  CardContent,
  Avatar,
  Typography,
  Chip,
  Grid,
  CircularProgress,
  Alert,
  Paper,
  Divider,
  Button,
  Link,
} from "@mui/material";
import { MapPin, Building2, ExternalLink, Twitter, Github } from "lucide-react";

const ProfileCard = () => {
  const { userData, loading, error } = useGithub();

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" py={8}>
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ borderRadius: 2 }}>
        {error}
      </Alert>
    );
  }

  if (!userData) {
    return (
      <Paper
        elevation={0}
        sx={{
          p: 8,
          textAlign: "center",
          borderRadius: 3,
          border: "2px dashed",
          borderColor: "divider",
        }}
      >
        <Github size={64} style={{ opacity: 0.3, marginBottom: 16 }} />
        <Typography variant="h6" color="text.secondary" gutterBottom>
          Search for a GitHub User
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Enter a username above to get started
        </Typography>
      </Paper>
    );
  }

  return (
    <Card elevation={3} sx={{ borderRadius: "18px", overflow: "visible" }}>
      <Box
        sx={{
          height: 120,
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          position: "relative",
          borderTopRightRadius: "18px",
          borderTopLeftRadius: "18px",
        }}
      />
      <CardContent sx={{ pt: 0 }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            mt: -6,
          }}
        >
          <Avatar
            src={userData?.avatar_url}
            sx={{
              width: 120,
              height: 120,
              border: "5px solid",
              borderColor: "background.paper",
              boxShadow: 3,
            }}
          />
          <Typography
            variant="h4"
            sx={{
              fontSize: { xs: "18px", sm: "20px", md: "24px" },
            }}
            fontWeight="bold"
            mt={2}
          >
            {userData?.name || userData?.login}
          </Typography>
          <Typography variant="body1" color="text.secondary" gutterBottom>
            @{userData?.login}
          </Typography>

          {userData?.bio && (
            <Typography
              variant="body2"
              color="text.secondary"
              textAlign="center"
              mt={1}
              maxWidth={500}
            >
              {userData?.bio}
            </Typography>
          )}

          <Box
            display="flex"
            gap={2}
            mt={3}
            flexWrap="wrap"
            justifyContent="center"
          >
            <Chip
              label={`${userData?.followers} Followers`}
              variant="outlined"
              size="medium"
            />
            <Chip
              label={`${userData?.following} Following`}
              variant="outlined"
              size="medium"
            />
            <Chip
              label={`${userData?.public_repos} Repos`}
              variant="outlined"
              size="medium"
            />
          </Box>

          <Divider sx={{ width: "100%", my: 3 }} />

          <Grid container spacing={2} sx={{ maxWidth: 600 }}>
            {userData?.location && (
              <Grid
                item
                xs={12}
                sm={6}
                sx={{
                  width: { xs: "100%", sm: "auto" },
                }}
              >
                <Box display="flex" alignItems="center" gap={1}>
                  <MapPin size={18} />
                  <Typography variant="body2">{userData?.location}</Typography>
                </Box>
              </Grid>
            )}
            {userData?.company && (
              <Grid item xs={12} sm={6}>
                <Box display="flex" alignItems="center" gap={1}>
                  <Building2 size={18} />
                  <Typography variant="body2">{userData?.company}</Typography>
                </Box>
              </Grid>
            )}
            {userData?.blog && (
              <Grid
                item
                xs={12}
                sm={6}
                sx={{
                  width: { xs: "100%", sm: "auto" },
                }}
              >
                <Box display="flex" alignItems="center" gap={1}>
                  <ExternalLink size={18} />
                  <Link
                    href={
                      userData?.blog.startsWith("http")
                        ? userData?.blog
                        : `https://${userData?.blog}`
                    }
                    target="_blank"
                    variant="body2"
                  >
                    Website
                  </Link>
                </Box>
              </Grid>
            )}
            {userData?.twitter_username && (
              <Grid
                item
                xs={12}
                sm={6}
                sx={{
                  width: { xs: "100%", sm: "auto" },
                }}
              >
                <Box display="flex" alignItems="center" gap={1}>
                  <Twitter size={18} />
                  <Link
                    href={`https://twitter.com/${userData?.twitter_username}`}
                    target="_blank"
                    variant="body2"
                  >
                    @{userData?.twitter_username}
                  </Link>
                </Box>
              </Grid>
            )}
          </Grid>

          <Button
            variant="contained"
            startIcon={<Github size={20} />}
            href={userData.html_url}
            target="_blank"
            sx={{ mt: 3, borderRadius: 2, textTransform: "none", px: 4 }}
          >
            View on GitHub
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};
export default ProfileCard;
