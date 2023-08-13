import Typography from "@mui/material/Typography";
import ResponsiveAppBar from "./navbar";
import * as React from "react";
import { Card, CardMedia } from "@mui/material";
import Box from "@mui/material/Box";
import { useEffect, useRef, useState } from "react";

const initialWidth = () => {
  let value = 10;
  if (typeof window !== "undefined") {
    if (window.innerWidth <= 430) {
      value = 10;
    } else if (window.innerWidth > 430 && window.innerWidth < 585) {
      value = 20;
    } else if (window.innerWidth >= 585) {
      value = 30;
    }
  }
  return value;
};

export default function Header({ title }) {
  const [height, setHeight] = useState();
  const [titleOffset, setTitleOffset] = useState(initialWidth);
  const imageRef = useRef(null);

  useEffect(() => {
    if (!imageRef.current) {
      return;
    }

    if (typeof window !== "undefined") {
      const resizeObserver = new ResizeObserver(() => {
        if (imageRef.current.offsetHeight !== height) {
          setHeight(imageRef.current.offsetHeight);
        }
        switch (true) {
          case imageRef.current.width <= 430:
            setTitleOffset(10);
            break;
          case imageRef.current.width < 585:
            setTitleOffset(20);
            break;
          case imageRef.current.width >= 585:
            setTitleOffset(30);
            break;
        }
      });

      resizeObserver.observe(imageRef.current);

      return function cleanup() {
        resizeObserver.disconnect();
      };
    }
  }, [imageRef.current]);

  return (
    <div>
      <ResponsiveAppBar />
      <Card position="fixed" top="0px" sx={{ borderRadius: 0 }}>
        <Typography
          gutterBottom
          position="absolute"
          width="100%"
          top={titleOffset + "%"}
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
        <CardMedia
          ref={imageRef}
          component="img"
          alt="Contemplative Reptile"
          image="./01.jpg"
          title="Contemplative Reptile"
        />

        <Typography
          gutterBottom
          position="absolute"
          top={titleOffset + 10 + "%"}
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
          height: { height },
          top: 0,
          zIndex: 150,
          backgroundColor: "primary.dark",
          opacity: 0.5,
        }}
      />
    </div>
  );
}
