import React from 'react';
import {
  Paper,
  Typography,
  Box,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from '@mui/material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { mockData } from '../services/mockData';

const History = () => {
  const [selectedMetric, setSelectedMetric] = React.useState('score');
  const [selectedPeriod, setSelectedPeriod] = React.useState('7j');

  const chartData = mockData.historicalData.labels.map((label, index) => ({
    jour: label,
    score: mockData.historicalData.scores[index],
    sinr: mockData.historicalData.sinr[index],
    packetLoss: mockData.historicalData.packetLoss[index],
  }));

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Historique des Performances
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
              <FormControl sx={{ minWidth: 200 }}>
                <InputLabel>Métrique</InputLabel>
                <Select
                  value={selectedMetric}
                  label="Métrique"
                  onChange={(e) => setSelectedMetric(e.target.value)}
                >
                  <MenuItem value="score">Score Global</MenuItem>
                  <MenuItem value="sinr">SINR</MenuItem>
                  <MenuItem value="packetLoss">Packet Loss</MenuItem>
                </Select>
              </FormControl>

              <FormControl sx={{ minWidth: 200 }}>
                <InputLabel>Période</InputLabel>
                <Select
                  value={selectedPeriod}
                  label="Période"
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                >
                  <MenuItem value="24h">24h</MenuItem>
                  <MenuItem value="7j">7 jours</MenuItem>
                  <MenuItem value="30j">30 jours</MenuItem>
                  <MenuItem value="90j">90 jours</MenuItem>
                </Select>
              </FormControl>
            </Box>

            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="jour" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey={selectedMetric}
                  stroke="#8884d8"
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Historique des Événements
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Date</TableCell>
                    <TableCell>Type</TableCell>
                    <TableCell>Zone</TableCell>
                    <TableCell>Description</TableCell>
                    <TableCell>Statut</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {mockData.complaints.map((event) => (
                    <TableRow key={event.id}>
                      <TableCell>{event.date}</TableCell>
                      <TableCell>Plainte</TableCell>
                      <TableCell>Zone {event.zone}</TableCell>
                      <TableCell>{event.type}</TableCell>
                      <TableCell>
                        <Chip
                          label={event.status}
                          size="small"
                          color={event.status === 'Résolu' ? 'success' : 'warning'}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default History;