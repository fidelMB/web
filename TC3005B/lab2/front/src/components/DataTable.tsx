import Box from '@mui/material/Box';
import { DataGrid } from '@mui/x-data-grid';
import type { GridColDef } from '@mui/x-data-grid';
import {
  Button,
  Stack,
  Modal,
  TextField,
  Typography,
} from '@mui/material';
import { useEffect, useState } from 'react';


type Row = {
  id: number;
  name: string;
  capital: string;
  currency: string;
};

export default function DataTable() {
  const [rows, setRows] = useState<Row[]>([]);
  const [open, setOpen] = useState(false);

  const [name, setName] = useState('');
  const [capital, setCapital] = useState('');
  const [currency, setCurrency] = useState('');

  useEffect(() => {
    fetchCountries();
  }, []);

  const fetchCountries = async () => {
    const response = await fetch('http://localhost:5000/api/countries');
    const data = await response.json();
    setRows(data);
  };

  const handleSave = async (id: number, name: string, capital: string, currency: string) => {
    await fetch(`http://localhost:5000/api/countries/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, capital, currency }),
    });
    alert('Country updated successfully!');
  };

  const handleDelete = async (id: number) => {
    await fetch(`http://localhost:5000/api/countries/${id}`, {
      method: 'DELETE',
    });
    alert('Country deleted successfully!');
    setRows((prevRows) => prevRows.filter((row) => row.id !== id));
  };

  const handleAddCountry = async () => {
    if (!name || !capital || !currency) {
      alert('Please fill all fields!');
      return;
    }

    await fetch('http://localhost:5000/api/countries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, capital, currency }),
    });

    alert('Country added successfully!');
    setOpen(false);
    setName('');
    setCapital('');
    setCurrency('');
    fetchCountries();
  };

  const columns: GridColDef<Row>[] = [
    { field: 'id', headerName: 'ID', width: 90 },
    { field: 'name', headerName: 'Name', width: 150, editable: true },
    { field: 'capital', headerName: 'Capital', width: 150, editable: true },
    { field: 'currency', headerName: 'Currency', width: 150, editable: true },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 200,
      sortable: false,
      renderCell: (params) => (
        <Stack direction="row" spacing={1} sx={{height: '100%', alignItems: 'center', justifyContent: 'center'}}>
          <Button
            variant="contained"
            color="primary"
            size="small"
            onClick={() =>
              handleSave(
                params.row.id,
                params.row.name,
                params.row.capital,
                params.row.currency
              )
            }
          >
            Save
          </Button>
          <Button
            variant="outlined"
            color="error"
            size="small"
            onClick={() => handleDelete(params.row.id)}
          >
            Delete
          </Button>
        </Stack>
      ),
    },
  ];

  return (
    <Box sx={{ height: 450, width: 800, margin: 'auto', mt: 4 }}>
      <Stack direction="row" justifyContent="space-between" mb={2}>
        <Typography variant="h6">Countries</Typography>
        <Button variant="contained" color="success" onClick={() => setOpen(true)}>
          + Add Country
        </Button>
      </Stack>

      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: { paginationModel: { pageSize: 5 } },
        }}
        pageSizeOptions={[5]}
        disableRowSelectionOnClick
        disableColumnResize
      />

      {/* Modal Form */}
      <Modal open={open} onClose={() => setOpen(false)}>
        <Box
          sx={{
            position: 'absolute' as const,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 400,
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            borderRadius: 2,
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
          }}
        >
          <Typography variant="h6" mb={1}>
            Add New Country
          </Typography>

          <TextField
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
          />
          <TextField
            label="Capital"
            value={capital}
            onChange={(e) => setCapital(e.target.value)}
            fullWidth
          />
          <TextField
            label="Currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            fullWidth
          />

          <Stack direction="row" justifyContent="flex-end" spacing={2} mt={2}>
            <Button onClick={() => setOpen(false)} color="error" variant="outlined">
              Cancel
            </Button>
            <Button onClick={handleAddCountry} variant="contained" color="primary">
              Save
            </Button>
          </Stack>
        </Box>
      </Modal>
    </Box>
  );
}
