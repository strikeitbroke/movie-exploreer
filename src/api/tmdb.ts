import axios from "axios";

const ACCESS_TOKEN =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlNzQzOWQ0NGRiMmJhOGJjZjg0MzlhNWI0MGFmZTA4MCIsIm5iZiI6MTc1NTY2MjEwNC4yMTksInN1YiI6IjY4YTU0NzE4ZWJhNTU2YzVmMzI1ZWU5MSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.z6EwPiC5tsUF4AOxzoWIiOVpxtzdCqvM0G268V7wenk";

const tmdb = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: {
    Authorization: `Bearer ${ACCESS_TOKEN}`,
  },
});

export default tmdb;
