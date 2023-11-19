import Layout from "../components/Layout";
import Header from "../components/Header";
import Typography from "@mui/material/Typography";
import * as React from "react";
import { List, ListItem } from "@mui/material";
import Box from "@mui/material/Box";

export default function Cookie() {
  return (
    <Layout>
      <Header title={"Cookie tájékoztató"} />

      <Box sx={{ ml: 3, mt: 5, mb: 5 }}>
        <Typography sx={{ mb: 2, fontWeight: "bold" }}>
          Weboldalunkon cookie-kat használunk, melyek célja az oldal modern és
          felhasználóbarát megjelenése illetve működése, az Ön adatainak
          biztonsága, valamint az általános felhasználói élmény javítása.
        </Typography>

        <Typography sx={{ fontWeight: "bold" }}>
          Milyen cookie-kat használunk az oldalon?
        </Typography>
        <List
          sx={{
            listStyleType: "disc",
            listStylePosition: "inside",
          }}
        >
          <ListItem sx={{ display: "list-item" }}>
            Emlékeznek, mi van a bevásárlókosarában
          </ListItem>
          <ListItem sx={{ display: "list-item" }}>
            Biztosítják a weboldal jó, eszközfüggetlen megjelenését
          </ListItem>
        </List>

        <Typography>
          Összességében elmondható, hogy oldalunkon három féle cookie-t
          használunk:
        </Typography>
        <List
          sx={{
            listStyleType: "disc",
            listStylePosition: "inside",
          }}
        >
          <ListItem sx={{ display: "list-item" }}>
            Ideiglenes cookie-kat, amik eltűnnek ha bezárja a böngészőjét
          </ListItem>
          <ListItem sx={{ display: "list-item" }}>
            „Tartós” cookie-kat, melyek egy ideig (jellemzően ~30-60 perc) a
            számítógépén maradnak, majd maguktól törlődnek. (tehát nem tároljuk
            hosszú távon)
          </ListItem>
          <ListItem sx={{ display: "list-item" }}>
            Permanens cooike-kat, melyek addig maradnak a számítógépén, amíg
            azokat Ön nem törli. Az ilyen sütik teszik azt lehetővé, hogy a
            böngésző bezárása után is megmaradjon a kosár tartalma.
          </ListItem>
        </List>

        <Typography sx={{ fontWeight: "bold" }}>
          Mi történik ha Ön nem fogadja el a cookie-k használatát?
        </Typography>
        <Typography>
          Az oldal csak cooike-k használatával tud működni, azok nélkül sem
          rendelni sem bejelentkezni nem tudna, így az oldal léte értelmét
          veszítené. Ezen okból kifolyólag Ön az oldal használatával tudomásul
          veszi és elfogadja a cookie tájékoztatóban (jelen dokumentum)
          leírtakat.
        </Typography>
      </Box>
    </Layout>
  );
}
