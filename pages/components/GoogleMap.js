import { useEffect, useRef } from "react";
import Box from "@mui/material/Box";

export default function GoogleMap({ center, zoom }) {
  const ref = useRef();

  useEffect(() => {
    new window.google.maps.Map(ref.current, {
      center,
      zoom,
    });
  });
  return (
    <Box
      sx={{ height: "300px", width: "300px", mt: 10, mb: 10 }}
      ref={ref}
      id="map"
    />
  );
}
