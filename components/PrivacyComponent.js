import Typography from "@mui/material/Typography";
import * as React from "react";
import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { List, ListItem } from "@mui/material";

function createData(name, calories, fat, carbs, protein) {
  return { name, calories, fat, carbs, protein };
}

const rows = [
  createData(
    "Név",
    "A kapcsolatfelvételhez, a vásárláshoz és a szabályszerű számla kiállításához szükséges.",
    "igen",
    24,
    4.0,
  ),
  createData("E-mail cím", "Kapcsolattartás.", "igen", 37, 4.3),
  createData(
    "Telefonszám",
    "Kapcsolattartás, a számlázással, vagy a szállítással kapcsolatos kérdések hatékonyabb egyeztetése.",
    "igen",
    24,
    6.0,
  ),
  createData(
    "Cégnév",
    "Kapcsolattartás cégek esetén",
    "igen csak jogi személyeknél",
    67,
    4.3,
  ),
  createData(
    "Adószám",
    "Üzleti vásárlások esetén",
    "igen csak jogi személyeknél",
    49,
    3.9,
  ),
  createData(
    "Számlázási név és cím",
    "A szabályszerű számla kiállítása, továbbá a szerződés létrehozása, tartalmának meghatározása, módosítása, teljesítésének figyelemmel kísérése, az abból származó díjak számlázása, valamint az azzal kapcsolatos követelések érvényesítése.",
    "igen",
    49,
    3.9,
  ),
  createData(
    "Szállítási név és cím",
    "A házhoz szállítás lehetővé tétele.",
    "",
    49,
    3.9,
  ),
];

export default function PrivacyComponent() {
  return (
    <Box>
      <Typography sx={{ mb: 2 }}>
        <strong>1.</strong> A <strong>www.szarvasilevendulabirtok.hu</strong>{" "}
        online bolt (a továbbiakban, mint „webshop”) a{" "}
        <strong>Demeterné Annus Krisztina</strong> ( 5540 Szarvas, Tanya II. 4/4
        ) (a továbbiakban, mint „Szolgáltató” vagy „Üzemeltető”) információs és
        vásárlási célból hozta létre, tartja fenn és üzemelteti.
      </Typography>
      <Typography sx={{ mb: 2 }}>
        <strong>2.</strong> Ön a webshopot anélkül is jogosult látogatni és azon
        böngészni, hogy önmagáról bármilyen személyes adatot meg kellene adnia,
        ám kérjük, vegye figyelembe, hogy a vásárláshoz, rendelés leadásához
        bizonyos adatok megadása szükséges.
      </Typography>
      <Typography sx={{ mb: 2 }}>
        Ezen adatok kezelésével kapcsolatban jelen nyilatkozat útján az
        Üzemeltető tájékoztatja a vásárlókat az általa kezelt személyes adatok
        köréről, az adatkezelés jogalapjáról (jogszabályi hátteréről), elveiről
        és céljáról, annak gyakorlatáról és e körben a vásárlók jogairól.
      </Typography>
      <Typography sx={{ mb: 2 }}>
        <strong>3.</strong> Jelen webshopban való megrendelési űrlap vásárlási
        céllal való elküldésével Ön kifejezetten elfogadja a jelen Adatkezelési
        és adatvédelmi nyilatkozatban foglaltakat és egyben az információs
        önrendelkezési jogról és az információszabadságról szóló 2011. évi CXII.
        törvény (a továbbiakban, mint „Infotv.”) 5. § (1) bekezdés a) pontja
        alapján önkéntesen hozzájárul adatainak célhoz kötött adatkezeléséhez,
        ezért kérjük, hogy regisztráció, illetve megrendelés elküldése előtt
        figyelmesen olvassa el a jelen Adatkezelési és adatvédelmi
        nyilatkozatot.
      </Typography>
      <Typography sx={{ mb: 2 }}>
        <strong>4.</strong> Ön, mint vásárló a megrendelése leadásával és az
        adatkezelés elfogadásával tudomásul veszi, és kifejezetten hozzájárul
        ahhoz, hogy az Üzemeltető az önként megadott valamennyi személyes
        adatát, így különösen, de nem kizárólagosan a nevét, lakcímét a
        megrendelés teljesítése érdekében nyilvántartsa.
      </Typography>
      <Typography sx={{ mb: 2 }}>
        Ön, mint vásárló kifejezetten tudomással bír arról, hogy a termékek
        megvásárlásával a webshoppal ügyfélkapcsolatba került, ily módon a
        megrendelt termék átadása céljából szükséges, szűk körű adatainak
        kezelése hatósági nyilvántartást nem igényel.
      </Typography>
      <Typography sx={{ mb: 2 }}>
        <strong>5.</strong> Az Üzemeltető kijelenti, hogy tiszteletben tartja az
        információs önrendelkezési jogot és minden szükséges intézkedést megtesz
        a vásárlók személyes adatainak kezelése során azok védelmében.
      </Typography>
      <Typography sx={{ mb: 2 }}>
        A jogszabályi előírásoknak eleget téve, bizalmasan kezeli a vásárlói
        által megadott személyes adatokat, és minden biztonsági, technikai
        intézkedést megtesz azok védelmében, garantálja azok biztonságát.
      </Typography>
      <Typography sx={{ mb: 2 }}>
        Az Üzemeltető célja, hogy az adatkezelésre vonatkozó alapvető
        jogszabályok betartásával tiszteletben tartsa vásárlói magánszféráját és
        megakadályozza a személyes adataikkal való visszaéléseket.
      </Typography>
      <Typography sx={{ mb: 2 }}>
        Az Üzemeltető kizárólag a megrendelés teljesítéséhez minimálisan
        szükséges személyes adatok szolgáltatását kéri Öntől, ennek megfelelően
        különleges adatnak minősülő adat megadását nem kéri.
      </Typography>
      <Typography sx={{ mb: 2 }}>
        <strong>6.</strong> Az Üzemeltető kizárólag abból a célból kér és kezel
        személyes adatokat, hogy vásárlót azonosítsa; hogy számára a webshop
        termékeit elérhetővé tegye, a megrendelés és a számlázás
        teljesíthetősége érdekében eljárjon, a webshop útján létrejött
        szerződéses feltételeket rögzítse és az ezek körében keletkező jogok
        gyakorlása és kötelezettségek teljesítése érdekében általánosan
        eljárjon.
      </Typography>
      <Typography sx={{ mb: 2 }}>
        <strong>7.</strong> Az Üzemeltető a kezelt személyes adatokat a fent
        meghatározott céloktól eltérő célokra nem használja, fel. Személyes
        adatok harmadik személyek vagy hatóságok számára történő kiadása a
        vásárló előzetes, kifejezett hozzájárulása esetén lehetséges.
      </Typography>
      <Typography sx={{ mb: 2 }}>
        Bizonyos esetekben azonban a megrendelés teljesítése érdekében (pl.
        futárszolgálat), elkerülhetetlen az adatok megosztása, ebben az esetben
        minden partnerünk szerződéses kötelezettségévé teszi, hogy kizárólag a
        megbízás teljesítése céljából és annak idejére használja fel azokat.
      </Typography>
      <Typography sx={{ mb: 2 }}>
        <strong>8.</strong> Az Üzemeltető csak olyan személyes adatot kér Öntől
        és kezel, amely az adatkezelés céljának megvalósulásához
        elengedhetetlen, a cél elérésére alkalmas. A személyes adat csak a cél
        megvalósulásához szükséges mértékben és ideig kezelhető.
      </Typography>
      <Typography sx={{ mb: 2 }}>
        Az adatkezelés során biztosítani kell az adatok pontosságát, teljességét
        és – ha az adatkezelés céljára tekintettel szükséges – naprakészségét,
        valamint azt, hogy az érintettet csak az adatkezelés céljához szükséges
        ideig lehessen azonosítani.
      </Typography>
      <Typography sx={{ mb: 2 }}>
        Az Üzemeltető azonban megadott személyes adatokat nem ellenőrzi, azok
        megfelelőségéért kizárólag az azt megadó vásárló felel.
      </Typography>
      <Typography sx={{ mb: 2 }}>
        Bármely vásárló az e-mail címének megadásakor egyben felelősséget vállal
        azért, hogy a megadott e-mail címről kizárólag ő vesz igénybe
        szolgáltatást. E felelősségvállalásra tekintettel egy megadott e-mail
        címen történt megrendelésekkel összefüggő mindennemű felelősség
        kizárólag azt a vásárlót terheli, aki az e-mail címet megadta.
      </Typography>
      <Typography sx={{ mb: 2 }}>
        <strong>9.</strong> Jelen webshop adatkezelési célja és alapelvei
        összhangban vannak az adatvédelemmel kapcsolatos hatályos
        jogszabályokkal különösen az Infotv. rendelkezéseivel.
      </Typography>
      <Typography>
        <strong>10.</strong> A webshopban kezelt adatok köre:{" "}
        <strong>Online rendeléshez kapcsolódó adatok</strong>
      </Typography>

      <TableContainer
        component={Paper}
        sx={{ mb: 5, mt: 5, minWidth: 400, maxWidth: 650 }}
      >
        <Table sx={{ minWidth: 400, maxWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell>
                <strong>Személyes adat</strong>
              </TableCell>
              <TableCell align="right">
                <strong>Az adatkezelés célja</strong>
              </TableCell>
              <TableCell align="right">
                <strong>Kötelező</strong>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <TableRow
                key={row.name}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  {row.name}
                </TableCell>
                <TableCell align="right">{row.calories}</TableCell>
                <TableCell align="right">{row.fat}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Typography sx={{ mb: 2 }}>
        <strong>11.</strong> A személyes adatokat az Üzemeltető a
        hozzájárulásának visszavonásáig kezeli. A hozzájárulását az Üzemeltető
        e-mail címre küldött levelében bármikor visszavonhatja. Egyebekben a
        megadott adatok törlése a regisztráció törlésével egyidejűleg is
        megtörténik.
      </Typography>
      <Typography sx={{ mb: 2 }}>
        A visszavonás vagy a törlés nem érinti azonban az Üzemeltetőnek a
        számvitelről szóló 2000. évi C. törvény 169. § (2) bekezdése alapján
        fennálló törvényi kötelezettségét a számviteli bizonylatok 8 évig
        történő őrzését illetően.
      </Typography>
      <Typography sx={{ mb: 2 }}>
        <strong>12.</strong> Az Üzemeltető, illetve a szervert üzemeltető
        szolgáltató a testre szabott kiszolgálás érdekében a vásárló
        számítógépén kis adatcsomagot, ún. sütit (cookie) helyeznek el és
        olvasnak vissza.
      </Typography>
      <Typography sx={{ mb: 2 }}>
        Ha a böngésző visszaküld egy korábban elmentett sütit, a sütit kezelő
        szolgáltatónak lehetősége van összekapcsolni a vásárló aktuális
        látogatásai során elmentett adatait a korábbiakkal, de kizárólag a saját
        tartalma tekintetében.
      </Typography>
      <Typography sx={{ mb: 2 }}>
        Felhívjuk figyelmét, hogy a legtöbb böngésző menüsorában található
        „Segítség” funkció, tájékoztatást nyújt arra vonatkozóan, hogy a
        Felhasználó saját böngészőjében hogyan tudja letiltani a cookie-kat.
      </Typography>
      <Typography sx={{ mb: 2 }}>
        <strong>13.</strong> Az adatok kezelése mindenben megfelel az
        elektronikus kereskedelmi szolgáltatások, valamint az információs
        társadalommal összefüggő szolgáltatások egyes kérdéseiről szóló 2001.
        évi CVIII. törvénynek, illetve az információs önrendelkezési jogról és
        az információszabadságról szóló 2011. évi CXII. törvényben foglalt
        valamennyi rendelkezésnek.
      </Typography>
      <Typography sx={{ mb: 2 }}>
        <strong>14.</strong> Az Üzemeltető bármikor lehetőséget biztosít Önnek
        arra, hogy tájékoztatást kérjen személyes adatai kezeléséről, kérje azok
        törlését, zárolását vagy helyesbítését. A felvilágosítás megtagadása
        esetén Ön bírósági jogorvoslattal élhet, illetve a Nemzeti Adatvédelmi
        és Információszabadság Hatósághoz fordulhat.
      </Typography>

      <Typography>
        <strong>Tárhelyszolgáltató</strong>: Robot és Gépember Kft. | rge.hu
      </Typography>
      <List
        sx={{
          listStyleType: "disc",
          listStylePosition: "inside",
        }}
      >
        <ListItem sx={{ display: "list-item" }}>
          Általános információ: robot@gep-ember.hu
        </ListItem>
        <ListItem sx={{ display: "list-item" }}>
          5540 Szarvas, Állomás utca 12/1.
        </ListItem>
      </List>

      <Typography sx={{ mb: 2 }}>
        <strong>Honlap készítő, és karbantartó</strong>: Demeter Ádám |
        dmtr.adam99@gmail.com
      </Typography>
      <Typography sx={{ mb: 2 }}>
        <strong>Hatályba lépés: 2023.11.22</strong>
      </Typography>
    </Box>
  );
}
