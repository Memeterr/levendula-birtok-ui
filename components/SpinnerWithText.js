import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import * as React from "react";

export default function SpinnerWithText() {
  return (
    <Box
      sx={{
        mb: 2,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/*<Typography sx={{ mb: 2 }}>*/}
      {/*  🚧 Hibába ütköztünk a tartalom betöltésekor, kérlek gyere vissza később.*/}
      {/*  🚧*/}
      {/*</Typography>*/}
      <CircularProgress />
    </Box>
  );
}
