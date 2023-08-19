import Typography from "@mui/material/Typography";
import * as React from "react";
import { Card, CardMedia } from "@mui/material";
import Box from "@mui/material/Box";
import { useEffect, useRef, useState } from "react";
import HeaderDivider from "./HeaderDivider";

export default function Header({ title }) {
  const [height, setHeight] = useState();
  const [titleOffset, setTitleOffset] = useState();
  const imageRef = useRef(null);

  useEffect(() => {
    if (!imageRef.current) {
      return;
    }

    const resizeObserver = new ResizeObserver(() => {
      if (imageRef.current.offsetHeight !== height) {
        setHeight(imageRef.current.offsetHeight);
      }
      switch (true) {
        case imageRef.current.width <= 600:
          setTitleOffset(11);
          break;
        case imageRef.current.width <= 900 && imageRef.current.width > 600:
          setTitleOffset(13);
          break;
        case imageRef.current.width <= 1200 && imageRef.current.width > 900:
          setTitleOffset(18);
          break;
        case imageRef.current.width <= 1536 && imageRef.current.width > 1200:
          setTitleOffset(20);
          break;
        case imageRef.current.width > 1536:
          setTitleOffset(25);
          break;
      }
    });

    resizeObserver.observe(imageRef.current);

    return function cleanup() {
      resizeObserver.disconnect();
    };
  }, [imageRef.current]);

  return (
    <div>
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

        <HeaderDivider height={height}></HeaderDivider>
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
