import { useState } from "react";
import { useGithub } from "../context/GithubContext";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemText,
  Paper,
  Divider,
  Link,
  CircularProgress,
} from "@mui/material";
import { Star, GitFork, Circle } from "lucide-react";
import { useInfiniteScroll } from "../hooks/useInfiniteScroll";
import { Fragment } from "@emotion/react/jsx-runtime";
import { languageColors } from "../constants/colors";

const RepoList = () => {
  const { repos, userData, loadMoreRepos, hasMore, loadingMore } = useGithub();
  const [tabValue, setTabValue] = useState(0);

  const shouldLoadMore = tabValue === 0;
  const lastRepoRef = useInfiniteScroll(
    loadMoreRepos,
    hasMore && shouldLoadMore,
    loadingMore
  );

  if (!userData) return null;

  return (
    <Box mt={4}>
      <Tabs
        value={tabValue}
        onChange={(_, v) => setTabValue(v)}
        sx={{ borderBottom: 1, borderColor: "divider", mb: 3 }}
      >
        <Tab label="Repositories" />
        <Tab label="About" />
      </Tabs>

      {tabValue === 0 && (
        <Box>
          {repos?.length === 0 ? (
            <Paper
              elevation={0}
              sx={{ p: 4, textAlign: "center", borderRadius: 2 }}
            >
              <Typography color="text.secondary">
                No public repositories
              </Typography>
            </Paper>
          ) : (
            <>
              <List sx={{ bgcolor: "background.paper", borderRadius: 2 }}>
                {repos?.map((repo, index) => (
                  <Fragment key={repo?.id}>
                    <ListItem
                      ref={index === repos?.length - 1 ? lastRepoRef : null}
                      alignItems="flex-start"
                      sx={{
                        "&:hover": { bgcolor: "action.hover" },
                        borderRadius: 1,
                        mb: 1,
                      }}
                    >
                      <ListItemText
                        primary={
                          <Box
                            display="flex"
                            alignItems="center"
                            gap={1}
                            mb={1}
                          >
                            <Link
                              href={repo?.html_url}
                              target="_blank"
                              variant="h6"
                              underline="hover"
                              color="primary"
                              fontWeight="bold"
                            >
                              {repo?.name}
                            </Link>
                            {repo?.private && (
                              <Chip label="Private" size="small" />
                            )}
                          </Box>
                        }
                        secondary={
                          <Box>
                            {repo?.description && (
                              <Typography
                                variant="body2"
                                color="text.secondary"
                                mb={1.5}
                              >
                                {repo?.description}
                              </Typography>
                            )}
                            <Box
                              display="flex"
                              gap={2}
                              alignItems="center"
                              flexWrap="wrap"
                            >
                              {repo?.language && (
                                <Box
                                  display="flex"
                                  alignItems="center"
                                  gap={0.5}
                                >
                                  <Circle
                                    size={12}
                                    fill={
                                      languageColors[repo?.language] || "#888"
                                    }
                                    color={
                                      languageColors[repo?.language] || "#888"
                                    }
                                  />
                                  <Typography variant="caption">
                                    {repo?.language}
                                  </Typography>
                                </Box>
                              )}
                              <Box display="flex" alignItems="center" gap={0.5}>
                                <Star size={14} />
                                <Typography variant="caption">
                                  {repo?.stargazers_count}
                                </Typography>
                              </Box>
                              <Box display="flex" alignItems="center" gap={0.5}>
                                <GitFork size={14} />
                                <Typography variant="caption">
                                  {repo?.forks_count}
                                </Typography>
                              </Box>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                Updated{" "}
                                {new Date(
                                  repo?.updated_at
                                ).toLocaleDateString()}
                              </Typography>
                            </Box>
                          </Box>
                        }
                      />
                    </ListItem>
                    {index < repos?.length - 1 && <Divider />}
                  </Fragment>
                ))}
              </List>

              {loadingMore && (
                <Box display="flex" justifyContent="center" mt={3}>
                  <CircularProgress size={40} />
                </Box>
              )}

              {!hasMore && repos?.length > 0 && (
                <Box display="flex" justifyContent="center" mt={3}>
                  <Typography variant="body2" color="text.secondary">
                    No more repositories
                  </Typography>
                </Box>
              )}
            </>
          )}
        </Box>
      )}

      {tabValue === 1 && (
        <Card sx={{ borderRadius: 2 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              About {userData?.name || userData?.login}
            </Typography>
            <Box mt={2}>
              <Typography variant="body2" color="text.secondary" paragraph>
                <strong>Username:</strong> {userData?.login}
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                <strong>Account Created:</strong>{" "}
                {new Date(userData?.created_at).toLocaleDateString()}
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                <strong>Public Repositories:</strong> {userData?.public_repos}
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                <strong>Public Gists:</strong> {userData?.public_gists}
              </Typography>
              {userData?.bio && (
                <Typography variant="body2" color="text.secondary" paragraph>
                  <strong>Bio:</strong> {userData?.bio}
                </Typography>
              )}
            </Box>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default RepoList;
