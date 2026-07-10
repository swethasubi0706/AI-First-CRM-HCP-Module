import {
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Button,
} from "@mui/material";

export default function InteractionTable({
  interactions,
  onEdit,
  onDelete,
}) {
  return (
    <Card elevation={3} sx={{ mt: 3 }}>
      <CardContent>

        <Typography
          variant="h5"
          fontWeight="bold"
          gutterBottom
          align="center"
        >
          Interaction History
        </Typography>

        <TableContainer component={Paper}>
          <Table>

            <TableHead>
              <TableRow>

                <TableCell><b>HCP Name</b></TableCell>

                <TableCell><b>Type</b></TableCell>

                <TableCell><b>Date</b></TableCell>

                <TableCell><b>Sentiment</b></TableCell>

                <TableCell><b>Action</b></TableCell>

              </TableRow>
            </TableHead>

            <TableBody>

              {interactions.length === 0 ? (

                <TableRow>

                  <TableCell colSpan={5} align="center">
                    No interactions yet
                  </TableCell>

                </TableRow>

              ) : (

                interactions.map((row, index) => (

                  <TableRow key={index}>

                   <TableCell>{row.hcp_name}</TableCell>

                   <TableCell>{row.interaction_type}</TableCell>

                   <TableCell>{row.interaction_date}</TableCell>
                    <TableCell>

                      <Chip
                       label={row.sentiment || "N/A"}
                       color={
  row.sentiment === "Positive"
    ? "success"
    : row.sentiment === "Neutral"
    ? "warning"
    : row.sentiment === "Negative"
    ? "error"
    : "default"
}
                      />

                    </TableCell>

                    <TableCell>

                    <>
  <Button
    size="small"
    variant="outlined"
    onClick={() => onEdit(index)}
    sx={{ mr: 1 }}
  >
    Edit
  </Button>

  <Button
    size="small"
    variant="contained"
    color="error"
    onClick={() => onDelete(index)}
  >
    Delete
  </Button>
</>

                    </TableCell>

                  </TableRow>

                ))

              )}

            </TableBody>

          </Table>
        </TableContainer>

      </CardContent>
    </Card>
  );
}