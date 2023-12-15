import * as React from "react";
import Box from "@mui/material/Box";
import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";

export default function MasonryImageList({ itemData }) {
  return (
    <Box sx={{ width: "100%", height: 550, overflowY: "scroll" }}>
      <ImageList variant="masonry" cols={3} gap={8}>
        {itemData.map((item) => (
          <ImageListItem key={item}>
            <Zoom>
              <img
                srcSet={`${item}?w=248&fit=crop&auto=format&dpr=2 2x`}
                src={`${item}?w=248&fit=crop&auto=format`}
                alt="img-alt"
                loading="lazy"
              />
            </Zoom>
          </ImageListItem>
        ))}
      </ImageList>
    </Box>
  );
}
