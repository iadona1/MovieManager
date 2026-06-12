export async function generateUserAccessToken(): Promise<string> {
  // Step 1: Create a request token
  const tokenRes = await fetch("https://api.themoviedb.org/4/auth/request_token", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_READ_ACCESS_TOKEN}`, // read-only token
    },
    body: JSON.stringify({ redirect_to: window.location.href }),
  });

  const tokenData = await tokenRes.json();
  if (!tokenData.success) throw new Error("Failed to create request token");

  const requestToken = tokenData.request_token;

  // Step 2: Redirect user to TMDB to approve the token
  window.location.href = `https://www.themoviedb.org/auth/access?request_token=${requestToken}`;

  // After approval, TMDB redirects back to your app
  // Then you call Step 3 (exchange for access token) — see useAccessToken.ts
  return requestToken;
}

export async function exchangeForAccessToken(requestToken: string): Promise<string> {
  // Step 3: Exchange approved request token for user access token
  const res = await fetch("https://api.themoviedb.org/4/auth/access_token", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_READ_ACCESS_TOKEN}`,
    },
    body: JSON.stringify({ request_token: requestToken }),
  });

  const data = await res.json();
  if (!data.success) throw new Error("Failed to exchange access token");

  // Store it for later use
  localStorage.setItem("tmdb_user_access_token", data.access_token);
  return data.access_token;
}

export function getUserAccessToken(): string | null {
  return localStorage.getItem("tmdb_user_access_token");
}