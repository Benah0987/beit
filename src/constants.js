// Store tokens
localStorage.setItem(ACCESS_TOKEN, yourAccessToken);
localStorage.setItem(REFRESH_TOKEN, yourRefreshToken);

// Retrieve tokens
const accessToken = localStorage.getItem(ACCESS_TOKEN);
const refreshToken = localStorage.getItem(REFRESH_TOKEN);