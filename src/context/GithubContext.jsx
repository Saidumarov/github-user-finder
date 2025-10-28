import { createContext, useContext, useRef, useState } from "react";
import { getUserData, getUserRepos } from "../api/github";

const GithubContext = createContext();

const GithubProvider = ({ children }) => {
  const [userData, setUserData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const lastFetchedUser = useRef("");

  const fetchUser = async (username) => {
    if (!username.trim()) return;

    const normalizedUsername = username.toLowerCase().trim();

    // Agar aynan o'sha user allaqachon yuklangan bo'lsa, qayta yuklama
    if (userData && userData.login.toLowerCase() === normalizedUsername) {
      return;
    }

    setLoading(true);
    setError(null);
    setPage(1);
    setHasMore(true);

    // Check cache
    const cached = localStorage.getItem(`github_user_${normalizedUsername}`);
    if (cached) {
      try {
        const { data, timestamp } = JSON.parse(cached);
        // Cache for 10 minutes
        if (Date.now() - timestamp < 600000) {
          console.log("📦 Loading from cache:", normalizedUsername);
          setUserData(data);
          lastFetchedUser.current = normalizedUsername;
          await fetchRepos(data.login, 1, true);
          setLoading(false);
          return;
        }
      } catch (e) {
        localStorage.removeItem(`github_user_${normalizedUsername}`);
      }
    }

    try {
      console.log("🌐 Fetching from API:", normalizedUsername);
      const response = await getUserData(username);
      const data = response.data;
      setUserData(data);
      lastFetchedUser.current = normalizedUsername;

      // Cache user data
      localStorage.setItem(
        `github_user_${normalizedUsername}`,
        JSON.stringify({
          data,
          timestamp: Date.now(),
        })
      );

      await fetchRepos(username, 1, true);
    } catch (err) {
      setError(
        err.response?.status === 404 ? "User not found" : "An error occurred"
      );
      setUserData(null);
      setRepos([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchRepos = async (username, pageNum, isNewSearch = false) => {
    try {
      if (!isNewSearch) {
        setLoadingMore(true);
      }

      const response = await getUserRepos(username, {
        per_page: 10,
        page: pageNum,
        sort: "updated",
      });

      const data = response.data;

      if (pageNum === 1 || isNewSearch) {
        setRepos(data);
      } else {
        setRepos((prev) => [...prev, ...data]);
      }

      setHasMore(data.length === 10);
    } catch (err) {
      console.error("Error fetching repos:", err);
      setHasMore(false);
    } finally {
      setLoadingMore(false);
    }
  };

  const loadMoreRepos = () => {
    if (userData && hasMore && !loadingMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchRepos(userData.login, nextPage, false);
    }
  };

  return (
    <GithubContext.Provider
      value={{
        userData,
        repos,
        loading,
        error,
        fetchUser,
        loadMoreRepos,
        hasMore,
        loadingMore,
      }}
    >
      {children}
    </GithubContext.Provider>
  );
};

const useGithub = () => {
  const context = useContext(GithubContext);
  if (!context) {
    throw new Error("useGithub must be used within GithubProvider");
  }
  return context;
};
export { GithubProvider, useGithub };
