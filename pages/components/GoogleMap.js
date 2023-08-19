import * as React from "react";

export default function GoogleMap({ mapWidth, mapHeight }) {
  return (
    <iframe
      width={mapWidth}
      height={mapHeight}
      frameborder="0"
      border="0"
      loading="lazy"
      allowFullScreen
      src="https://www.google.com/maps/embed/v1/place?q=place_id:ChIJ6edS6GOpRkcRnRkcc7Rfiuo&key=AIzaSyAn3jRHh0MIp-XkX0UKNRN5gIkU-2A0wmc"
    ></iframe>
  );
}
