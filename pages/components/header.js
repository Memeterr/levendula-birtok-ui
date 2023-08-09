import Typography from "@mui/material/Typography";
import ResponsiveAppBar from "./navbar";
import * as React from "react";
import { Card, CardMedia } from "@mui/material";
import Box from "@mui/material/Box";

export default function Header({ title }) {
  return (
    <div>
      <ResponsiveAppBar />
      <Card position="fixed" top="0px" sx={{ borderRadius: 0 }}>
        <CardMedia
          component="img"
          alt="Contemplative Reptile"
          image="./01.jpg"
          title="Contemplative Reptile"
        />
        <Typography
          gutterBottom
          position="absolute"
          top="30%"
          width="100%"
          color="white"
          backgroundColor="none"
          sx={{
            zIndex: 200,
            justifyContent: "center",
            display: "flex",
            typography: { xs: "h5", sm: "h4", md: "h3", lg: "h2", xl: "h2" },

            //   Font styling
            mixBlendMode: "overlay",
            fontWeight: 900,
            textTransform: "uppercase",
            letterSpacing: "8px",
            lineHeight: "1em",
            textShadow: "0px 0px 10px rgba(0,0,0,0.3)",
          }}
        >
          {title}
        </Typography>
        <Typography
          gutterBottom
          position="absolute"
          top="45%"
          width="100%"
          color="white"
          backgroundColor="none"
          sx={{
            zIndex: 200,
            justifyContent: "center",
            display: "flex",
            typography: {
              xs: "h5",
              sm: "h4",
              md: "h3",
              lg: "h2",
              xl: "subtitle1",
            },
          }}
        >
          🚧 Site under construction 🚧
        </Typography>
      </Card>
      {/* cover overlay */}
      <Box
        position="absolute"
        sx={{
          width: "100%",
          height: 1053,
          top: 0,
          zIndex: 150,
          backgroundColor: "primary.dark",
          opacity: 0.5,
        }}
      />
    </div>
  );
}
