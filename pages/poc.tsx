import React, { useState } from "react";
import { GetServerSideProps } from "next";
import {
  Button,
  Container,
  Dialog,
  DialogContent,
  DialogTitle,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@material-ui/core";
import { KeyboardDatePicker } from "@material-ui/pickers";
import { makeStyles } from "@material-ui/core/styles";

const useStyles = makeStyles((theme) => ({
  root: { paddingTop: theme.spacing(4) },
  paper: { padding: theme.spacing(3) },
}));

type Props = { renderedAt: string; mode: string };

export const getServerSideProps: GetServerSideProps<Props> = async () => ({
  props: {
    renderedAt: new Date().toISOString(),
    mode: "ssr",
  },
});

export default function Home({ renderedAt, mode }: Props) {
  const classes = useStyles();
  const [value, setValue] = useState<string>("PoC");
  const [date, setDate] = useState<Date | null>(new Date());
  const [open, setOpen] = useState(false);

  return (
    <Container className={classes.root} maxWidth="md">
      <Paper className={classes.paper}>
        <Typography variant="h4" gutterBottom>
          POLONEX Next.js SSR PoC
        </Typography>
        <Typography color="textSecondary" paragraph>
          Режим: {mode}. Відрендерено на сервері: {renderedAt}
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Текстове поле"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              variant="outlined"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <KeyboardDatePicker
              fullWidth
              label="Дата"
              format="dd.MM.yyyy"
              value={date}
              onChange={setDate}
              inputVariant="outlined"
            />
          </Grid>
          <Grid item xs={12}>
            <Button variant="contained" color="primary" onClick={() => setOpen(true)}>
              Відкрити діалог
            </Button>
          </Grid>
        </Grid>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Компонент</TableCell>
              <TableCell>Статус</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell>Button / Grid / Paper</TableCell>
              <TableCell>ok</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>TextField</TableCell>
              <TableCell>ok</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>KeyboardDatePicker (v4)</TableCell>
              <TableCell>ok</TableCell>
            </TableRow>
          </TableBody>
        </Table>

        <Dialog open={open} onClose={() => setOpen(false)}>
          <DialogTitle>MUI v4 Dialog</DialogTitle>
          <DialogContent>Діалог працює.</DialogContent>
        </Dialog>

        <Typography style={{ marginTop: 24 }}>
          <a href="/site/cdb3/dashboard">Перевірити CSR catch-all</a>
        </Typography>
      </Paper>
    </Container>
  );
}
