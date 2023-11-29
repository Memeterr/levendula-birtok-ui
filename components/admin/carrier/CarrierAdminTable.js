import * as React from "react";
import { useEffect } from "react";
import TableContainer from "@mui/material/TableContainer";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { StyledTableCell } from "../StyledTableCell";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableFooter from "@mui/material/TableFooter";
import TablePagination from "@mui/material/TablePagination";
import TablePaginationActions from "../TablePaginationActions";
import Box from "@mui/material/Box";
import EditCarrierModal from "./EditCarrierModal";

export default function CarrierAdminTable({ carriers }) {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);

  const [controlledCarriers, setControlledCarriers] = React.useState(carriers);

  useEffect(() => {
    //TODO error on console when table edited
    setControlledCarriers(carriers);
  }, [carriers]);

  // Avoid a layout jump when reaching the last page with empty rows.
  const emptyRows =
    page > 0
      ? Math.max(0, (1 + page) * rowsPerPage - controlledCarriers.length)
      : 0;

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <TableContainer component={Paper} sx={{ maxWidth: 750 }}>
      <Table sx={{ minWidth: 500 }} aria-label="custom pagination table">
        <TableHead>
          <TableRow>
            <StyledTableCell></StyledTableCell>
            <StyledTableCell>Szállítási mód</StyledTableCell>
            <StyledTableCell>Azonosító</StyledTableCell>
            <StyledTableCell>Ára</StyledTableCell>
            <StyledTableCell></StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {(rowsPerPage > 0
            ? controlledCarriers.slice(
                page * rowsPerPage,
                page * rowsPerPage + rowsPerPage,
              )
            : controlledCarriers
          ).map((row) => (
            <TableRow key={row.name}>
              <TableCell component="th" scope="row" width={"80px"}>
                <Box
                  component="img"
                  width="50px"
                  src={"/placeholder.png"}
                  alt={"placeholder"}
                  sx={{
                    borderRadius: "5px",
                    objectFit: "cover",
                  }}
                />
              </TableCell>
              <TableCell component="th" scope="row">
                {row.name}
              </TableCell>
              <TableCell style={{ width: 160 }}>{row.uniqueName}</TableCell>
              <TableCell style={{ width: 120 }}>{row.price}&nbsp;Ft</TableCell>
              <TableCell style={{ width: 40 }}>
                <EditCarrierModal
                  product={row}
                  setProducts={setControlledCarriers}
                />
              </TableCell>
            </TableRow>
          ))}
          {emptyRows > 0 && (
            <TableRow style={{ height: 53 * emptyRows }}>
              <TableCell colSpan={6} />
            </TableRow>
          )}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TablePagination
              labelRowsPerPage={"Megjelenített sorok száma:"}
              rowsPerPageOptions={[5, 10, 25, { label: "Összes", value: -1 }]}
              colSpan={4}
              count={controlledCarriers.length}
              rowsPerPage={rowsPerPage}
              page={page}
              SelectProps={{
                inputProps: {
                  "aria-label": "rows per page",
                },
                native: true,
              }}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              ActionsComponent={TablePaginationActions}
            />
          </TableRow>
        </TableFooter>
      </Table>
    </TableContainer>
  );
}
