import * as React from "react";
import Box from "@mui/material/Box";
import process from "next/dist/build/webpack/loaders/resolve-url-loader/lib/postcss";

export default function GoogleMap({
  mapWidth,
  mapHeight,
  allowBackground = true,
}) {
  return (
    <Box
      position="relative"
      width={allowBackground ? "100%" : mapWidth}
      height={allowBackground ? "100%" : mapHeight}
    >
      <Box
        width="100%"
        height="100%"
        sx={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 10,
        }}
      >
        <iframe
          height={allowBackground ? mapHeight : "100%"}
          width={allowBackground ? mapWidth : "100%"}
          frameBorder="0"
          border="0"
          loading="lazy"
          allowFullScreen
          src={
            "https://www.google.com/maps/embed/v1/place?q=place_id:ChIJ6edS6GOpRkcRnRkcc7Rfiuo&key=" +
            process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
          }
        ></iframe>
      </Box>
      {allowBackground ? (
        <Box>
          <Box
            position="absolute"
            top="0"
            left="0"
            component="img"
            height="100%"
            width="100%"
            z-index="0"
            sx={{ filter: "blur(2px)" }}
            src="./20210629-DSC_6666.jpg"
            alt="Google map háttér"
          />
          <Box
            position="absolute"
            sx={{
              width: "100%",
              height: "100%",
              top: 0,
              left: 0,
              zIndex: 1,
              backgroundColor: "black",
              opacity: 0.4,
            }}
          />
        </Box>
      ) : null}
    </Box>
  );
}
