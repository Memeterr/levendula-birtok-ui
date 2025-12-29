import * as React from "react";
import { useEffect } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableFooter from "@mui/material/TableFooter";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import TablePaginationActions from "../TablePaginationActions";
import { StyledTableCell } from "../StyledTableCell";
import TableHead from "@mui/material/TableHead";
import AddProductModal from "./AddProductModal";
import EditProductModal from "./EditProductModal";
import DeleteProductModal from "./DeleteProductModal";
import PublishedWithChangesOutlinedIcon from "@mui/icons-material/PublishedWithChangesOutlined";
import UnpublishedOutlinedIcon from "@mui/icons-material/UnpublishedOutlined";
import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
import { styled } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import StarOutlineIcon from "@mui/icons-material/StarOutline";

const productCategories = [
  {
    id: 0,
    name: "SCENT_BAG",
    isSelected: false,
    displayName: "Illatzsák",
  },
  {
    id: 1,
    name: "EYE_PILLOW",
    isSelected: false,
    displayName: "Szempárna",
  },
  {
    id: 2,
    name: "SYRUP",
    isSelected: false,
    displayName: "Szörp",
  },
  {
    id: 3,
    name: "HEALTH",
    isSelected: false,
    displayName: "Egészség",
  },
  {
    id: 4,
    name: "JAM",
    isSelected: false,
    displayName: "Lekvár",
  },
  {
    id: 5,
    name: "OIL",
    isSelected: false,
    displayName: "Olaj",
  },
  {
    id: 6,
    name: "MAGNET",
    isSelected: false,
    displayName: "Mágnes",
  },
  {
    id: 7,
    name: "SALT_BAG",
    isSelected: false,
    displayName: "Sópárna",
  },
  {
    id: 8,
    name: "TEA",
    isSelected: false,
    displayName: "Tea",
  },
];

const HtmlTooltip = styled(({ className, ...props }) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    // backgroundColor: "#f5f5f9",
    // color: "rgba(0, 0, 0, 0.87)",
    maxWidth: 250,
    fontSize: theme.typography.pxToRem(14),
    border: "1px solid #dadde9",
  },
}));

export default function ProductAdminTableV2({ products }) {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);

  const [controlledProducts, setControlledProducts] = React.useState(products);

  useEffect(() => {
    //TODO error on console when table edited
    setControlledProducts(products);
  }, [products]);

  // Avoid a layout jump when reaching the last page with empty rows.
  const emptyRows =
    page > 0
      ? Math.max(0, (1 + page) * rowsPerPage - controlledProducts.length)
      : 0;

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 500 }} aria-label="custom pagination table">
        <TableHead>
          <TableRow>
            <StyledTableCell></StyledTableCell>
            <StyledTableCell></StyledTableCell>
            <StyledTableCell>Termék neve</StyledTableCell>
            <StyledTableCell align="center">Azonosító</StyledTableCell>
            <StyledTableCell align="center">Ára</StyledTableCell>
            <StyledTableCell align="center">Készlet</StyledTableCell>
            <StyledTableCell align="center">Kategória</StyledTableCell>
            <StyledTableCell align="center">Kiemelt</StyledTableCell>
            <StyledTableCell align="center"></StyledTableCell>
            <StyledTableCell align="center">
              <AddProductModal
                categories={productCategories}
                setProducts={setControlledProducts}
              />
            </StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {(rowsPerPage > 0
            ? controlledProducts.slice(
                page * rowsPerPage,
                page * rowsPerPage + rowsPerPage,
              )
            : controlledProducts
          ).map((row) => (
            <TableRow key={row.name}>
              <TableCell
                component="th"
                scope="row"
                width={"50px"}
                sx={{ backgroundColor: row.isDisabled ? "#d6d6d6" : "" }}
              >
                {row.shortDescription === undefined ||
                row.shortDescription === null ||
                row.shortDescription === "" ||
                row.longDescription === undefined ||
                row.longDescription === null ||
                row.longDescription === "" ||
                row.img === undefined ||
                row.img === null ||
                row.img.url === "" ||
                row.imgAlt === undefined ||
                row.imgAlt === null ||
                row.imgAlt === "" ||
                row.useCases === undefined ||
                row.useCases === null ||
                row.useCases === "" ? (
                  <HtmlTooltip
                    placement="right"
                    title={
                      <React.Fragment>
                        <Typography color="inherit">
                          Ezek nincsenek még kitöltve:
                        </Typography>
                        {row.shortDescription === undefined ||
                        row.shortDescription === null ||
                        row.shortDescription === "" ? (
                          <Box>• Rövid leírás</Box>
                        ) : null}
                        {row.longDescription === undefined ||
                        row.longDescription === null ||
                        row.longDescription === "" ? (
                          <Box>• Hosszú leírás</Box>
                        ) : null}
                        {row.img === undefined ||
                        row.img === null ||
                        row.img.url === "" ? (
                          <Box>• Kép</Box>
                        ) : null}
                        {row.imgAlt === undefined ||
                        row.imgAlt === null ||
                        row.imgAlt === "" ? (
                          <Box>• Kép leírás</Box>
                        ) : null}
                        {row.useCases === undefined ||
                        row.useCases === null ||
                        row.useCases === "" ? (
                          <Box>• Használati leírás</Box>
                        ) : null}
                      </React.Fragment>
                    }
                  >
                    <UnpublishedOutlinedIcon style={{ color: "#d32f2f" }} />
                  </HtmlTooltip>
                ) : (
                  <HtmlTooltip
                    placement="bottom"
                    title={"Minden adat kitöltve!"}
                  >
                    <PublishedWithChangesOutlinedIcon
                      style={{ color: "#2e7d32" }}
                    />
                  </HtmlTooltip>
                )}
              </TableCell>
              <TableCell
                component="th"
                scope="row"
                width={"80px"}
                sx={{ backgroundColor: row.isDisabled ? "#d6d6d6" : "" }}
              >
                {row.img !== undefined ? (
                  <Box
                    component="img"
                    height="50px"
                    width="50px"
                    src={row.img.url}
                    alt={row.title}
                    sx={{
                      borderRadius: "5px",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <Box
                    component="img"
                    height="50px"
                    width="50px"
                    src={"/placeholder.png"}
                    alt={"placeholder"}
                    sx={{
                      borderRadius: "5px",
                      objectFit: "cover",
                    }}
                  />
                )}
              </TableCell>
              <TableCell
                component="th"
                scope="row"
                sx={{ backgroundColor: row.isDisabled ? "#d6d6d6" : "" }}
              >
                {row.name}
              </TableCell>
              <TableCell
                style={{ width: 160 }}
                align="center"
                sx={{ backgroundColor: row.isDisabled ? "#d6d6d6" : "" }}
              >
                {row.uniqueName}
              </TableCell>
              <TableCell
                style={{ width: 160 }}
                align="center"
                sx={{ backgroundColor: row.isDisabled ? "#d6d6d6" : "" }}
              >
                {row.price}&nbsp;Ft
              </TableCell>
              <TableCell
                style={{ width: 160 }}
                align="center"
                sx={{ backgroundColor: row.isDisabled ? "#d6d6d6" : "" }}
              >
                {row.quantity}&nbsp;db
              </TableCell>
              <TableCell
                style={{ width: 160 }}
                align="center"
                sx={{ backgroundColor: row.isDisabled ? "#d6d6d6" : "" }}
              >
                {
                  productCategories.find((item) => item.name === row.category)
                    .displayName
                }
              </TableCell>
              <TableCell
                style={{ width: 40 }}
                align="center"
                sx={{ backgroundColor: row.isDisabled ? "#d6d6d6" : "" }}
              >
                {row.isHighlighted && (
                  <StarOutlineIcon style={{ color: "#ffac33" }} />
                )}
              </TableCell>
              <TableCell
                style={{ width: 40 }}
                align="center"
                sx={{ backgroundColor: row.isDisabled ? "#d6d6d6" : "" }}
              >
                <EditProductModal
                  product={row}
                  categories={productCategories}
                  setProducts={setControlledProducts}
                />
              </TableCell>
              <TableCell
                style={{ width: 40 }}
                align="center"
                sx={{ backgroundColor: row.isDisabled ? "#d6d6d6" : "" }}
              >
                <DeleteProductModal product={row} />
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
              colSpan={10}
              count={controlledProducts.length}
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
