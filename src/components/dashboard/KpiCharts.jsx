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
} from '@mui/material';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { mockData } from '../../services/mockData';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

const KpiCharts = () => {
  const [timeRange, setTimeRange] = React.useState('7j');

  const pieData = mockData.zones.map(zone => ({
    name: zone.name,
    value: zone.score,
  }));

  return (
    <Grid container spacing={3}>
      {/* Graphique SINR */}
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Typography variant="h6">Évolution SINR</Typography>
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel>Période</InputLabel>
              <Select value={timeRange} label="Période" onChange={(e) => setTimeRange(e.target.value)}>
                <MenuItem value="24h">24h</MenuItem>
                <MenuItem value="7j">7 jours</MenuItem>
                <MenuItem value="30j">30 jours</MenuItem>
              </Select>
            </FormControl>
          </Box>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={mockData.historicalData.labels.map((label, index) => ({
              jour: label,
              sinr: mockData.historicalData.sinr[index],
              score: mockData.historicalData.scores[index],
            }))}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="jour" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="sinr" stroke="#8884d8" name="SINR (dB)" />
              <Line yAxisId="right" type="monotone" dataKey="score" stroke="#82ca9d" name="Score" />
            </LineChart>
          </ResponsiveContainer>
        </Paper>
      </Grid>

      {/* Graphique Packet Loss */}
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>Packet Loss par Zone</Typography>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mockData.zones}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="congestion" fill="#8884d8" name="Congestion (%)" />
              <Bar dataKey="complaints" fill="#82ca9d" name="Plaintes" />
            </BarChart>
          </ResponsiveContainer>
        </Paper>
      </Grid>

      {/* Distribution des scores */}
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>Distribution des Scores par Zone</Typography>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Paper>
      </Grid>

      {/* Jitter par cellule */}
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>Jitter par Cellule</Typography>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={mockData.cells}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="id" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="jitter" stroke="#8884d8" fill="#8884d8" name="Jitter (ms)" />
            </AreaChart>
          </ResponsiveContainer>
        </Paper>
      </Grid>
    </Grid>
  );
};

export default KpiCharts;