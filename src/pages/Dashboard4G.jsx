import React from 'react';
import {
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  Warning,
  CheckCircle,
} from '@mui/icons-material';
import KpiCharts from '../components/dashboard/KpiCharts';
import { mockData, getTopCongestedZones, getTopComplaints } from '../services/mockData';

const Dashboard4G = () => {
  const topCongestedZones = getTopCongestedZones();
  const topComplaints = getTopComplaints();

  const getScoreColor = (score) => {
    if (score >= 90) return 'success';
    if (score >= 70) return 'warning';
    return 'error';
  };

  return (
    <Box>
      {/* KPIs principaux */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Score Moyen Global
              </Typography>
              <Typography variant="h4" component="div">
                87
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                <TrendingUp sx={{ color: 'success.main', mr: 1 }} />
                <Typography variant="body2" color="success.main">
                  +5% vs hier
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                SINR Moyen
              </Typography>
              <Typography variant="h4" component="div">
                16.2 dB
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                <TrendingUp sx={{ color: 'success.main', mr: 1 }} />
                <Typography variant="body2" color="success.main">
                  Bon niveau
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Utilisateurs Actifs
              </Typography>
              <Typography variant="h4" component="div">
                2,847
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                <TrendingUp sx={{ color: 'success.main', mr: 1 }} />
                <Typography variant="body2" color="success.main">
                  +12% aujourd'hui
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Cellules Actives
              </Typography>
              <Typography variant="h4" component="div">
                24
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                <CheckCircle sx={{ color: 'success.main', mr: 1 }} />
                <Typography variant="body2" color="success.main">
                  2 en maintenance
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Top statistiques */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Top 3 Zones Congestionnées
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Zone</TableCell>
                    <TableCell align="right">Congestion (%)</TableCell>
                    <TableCell align="right">Score</TableCell>
                    <TableCell align="right">Plaintes</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {topCongestedZones.map((zone) => (
                    <TableRow key={zone.name}>
                      <TableCell component="th" scope="row">
                        {zone.name}
                      </TableCell>
                      <TableCell align="right">
                        <Chip
                          label={`${zone.congestion}%`}
                          size="small"
                          color={zone.congestion > 80 ? 'error' : 'warning'}
                        />
                      </TableCell>
                      <TableCell align="right">
                        <Chip
                          label={zone.score}
                          size="small"
                          color={getScoreColor(zone.score)}
                        />
                      </TableCell>
                      <TableCell align="right">{zone.complaints}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Top 3 Zones avec Plaintes
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Zone</TableCell>
                    <TableCell align="right">Plaintes</TableCell>
                    <TableCell align="right">Score</TableCell>
                    <TableCell align="right">Congestion</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {topComplaints.map((zone) => (
                    <TableRow key={zone.name}>
                      <TableCell component="th" scope="row">
                        {zone.name}
                      </TableCell>
                      <TableCell align="right">
                        <Chip
                          label={zone.complaints}
                          size="small"
                          color={zone.complaints > 10 ? 'error' : 'warning'}
                        />
                      </TableCell>
                      <TableCell align="right">
                        <Chip
                          label={zone.score}
                          size="small"
                          color={getScoreColor(zone.score)}
                        />
                      </TableCell>
                      <TableCell align="right">{zone.congestion}%</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
      </Grid>

      {/* Graphiques */}
      <KpiCharts />

      {/* Tableau des cellules */}
      <Paper sx={{ p: 2, mt: 3 }}>
        <Typography variant="h6" gutterBottom>
          Détail par Cellule
        </Typography>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Cellule</TableCell>
                <TableCell>Zone</TableCell>
                <TableCell align="right">SINR (dB)</TableCell>
                <TableCell align="right">Jitter (ms)</TableCell>
                <TableCell align="right">Packet Loss (%)</TableCell>
                <TableCell align="right">Utilisateurs</TableCell>
                <TableCell align="right">Score IA</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {mockData.cells.map((cell) => (
                <TableRow key={cell.id}>
                  <TableCell component="th" scope="row">
                    {cell.id}
                  </TableCell>
                  <TableCell>Zone {cell.zone}</TableCell>
                  <TableCell align="right">
                    <Chip
                      label={cell.sinr}
                      size="small"
                      color={cell.sinr > 15 ? 'success' : cell.sinr > 10 ? 'warning' : 'error'}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Chip
                      label={cell.jitter}
                      size="small"
                      color={cell.jitter < 5 ? 'success' : cell.jitter < 10 ? 'warning' : 'error'}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Chip
                      label={cell.packetLoss}
                      size="small"
                      color={cell.packetLoss < 0.5 ? 'success' : cell.packetLoss < 1 ? 'warning' : 'error'}
                    />
                  </TableCell>
                  <TableCell align="right">{cell.users}</TableCell>
                  <TableCell align="right">
                    <Chip
                      label={cell.score}
                      size="small"
                      color={getScoreColor(cell.score)}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default Dashboard4G;