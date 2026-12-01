import { useEffect, useState } from "react";
import Head from "next/head";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { defaultTheme } from "../../utils/const";
import adminApi, {
  ADMIN_SESSION_ENDED,
  getAdminToken,
  loginAdmin,
  logoutAdmin,
} from "../../lib/admin-api";

export default function AdminAuth({ children }) {
  const [status, setStatus] = useState("checking");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    const sessionEnded = () => {
      setStatus("anonymous");
      setError("");
    };
    window.addEventListener(ADMIN_SESSION_ENDED, sessionEnded);
    if (getAdminToken()) {
      adminApi.get("/v1/admin/session").then(
        () => active && setStatus("authenticated"),
        (error) => {
          if (!active) return;
          setStatus("anonymous");
          if (error.response?.status !== 401) {
            setError("A szerver nem elérhető. Próbálja újra később.");
          }
        },
      );
    } else {
      setStatus("anonymous");
    }
    return () => {
      active = false;
      window.removeEventListener(ADMIN_SESSION_ENDED, sessionEnded);
    };
  }, []);

  const handleLogin = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await loginAdmin(username, password);
      setStatus("authenticated");
    } catch (error) {
      setError(
        error.response?.status === 401
          ? "Hibás felhasználónév vagy jelszó."
          : "A bejelentkezés nem sikerült. Próbálja újra később.",
      );
    } finally {
      setPassword("");
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    setBusy(true);
    try {
      await logoutAdmin();
    } catch {
      // Local access is cleared even if the server cannot be reached.
    } finally {
      setBusy(false);
    }
  };

  return (
    <ThemeProvider theme={defaultTheme}>
      <Head>
        <title>Admin bejelentkezés | Szarvasi Levendula Birtok</title>
        <meta name="robots" content="noindex,nofollow" />
      </Head>
      {status === "checking" ? (
        <Box sx={{ display: "flex", justifyContent: "center", p: 8 }}>
          <CircularProgress aria-label="Bejelentkezés ellenőrzése" />
        </Box>
      ) : status === "authenticated" ? (
        <>
          <Box sx={{ display: "flex", justifyContent: "flex-end", p: 2 }}>
            <Button onClick={handleLogout} disabled={busy} color="secondary">
              Kijelentkezés
            </Button>
          </Box>
          {children}
        </>
      ) : (
        <Paper
          component="form"
          onSubmit={handleLogin}
          sx={{ maxWidth: 400, mx: "auto", my: 8, p: 4 }}
        >
          <Typography variant="h4" component="h1" sx={{ mb: 3 }}>
            Admin bejelentkezés
          </Typography>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField
            label="Felhasználónév"
            autoComplete="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
            fullWidth
            margin="normal"
            inputProps={{ maxLength: 256 }}
          />
          <TextField
            label="Jelszó"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            fullWidth
            margin="normal"
            inputProps={{ maxLength: 1024 }}
          />
          <Button
            type="submit"
            variant="contained"
            color="secondary"
            disabled={busy}
            fullWidth
            sx={{ mt: 2 }}
          >
            {busy ? "Bejelentkezés..." : "Bejelentkezés"}
          </Button>
        </Paper>
      )}
    </ThemeProvider>
  );
}
