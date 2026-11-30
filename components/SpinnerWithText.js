import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import * as React from "react";

export const LOADING_TIMEOUT_MS = 5000;

export default function SpinnerWithText({
  timeout = LOADING_TIMEOUT_MS,
  color = "primary",
  textColor = "text.primary",
  sx = {},
}) {
  const [timedOut, setTimedOut] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => setTimedOut(true), timeout);
    return () => clearTimeout(timer);
  }, [timeout]);

  return (
    <Box
      sx={{
        mb: 2,
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        ...sx,
      }}
    >
      {timedOut ? (
        <Typography textAlign="center" color={textColor} sx={{ px: 2 }}>
          Sajnáljuk, a tartalom betöltése jelenleg nem lehetséges. Kérjük,
          próbálja újra később.
        </Typography>
      ) : (
        <CircularProgress color={color} />
      )}
    </Box>
  );
}
