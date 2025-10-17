import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.themoviedb.org/3/',
  headers: {
    Authorization: `Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjOGIzMWQ5MjQ2NDA4M2MyNTgxMjhlYWMwNjAxNDg3YyIsIm5iZiI6MTc1OTUxMjM1Ny43NzMsInN1YiI6IjY4ZTAwNzI1Nzk2MzIxZmU5N2MyZWE4ZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.-3AnBfKkV5M9837fBVzur8BXi6NkcuvK3IgU9uZcSqc`,
  },
});

export default api;
