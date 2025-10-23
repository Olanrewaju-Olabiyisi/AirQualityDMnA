import React from "react";
import { Card, Table } from "react-bootstrap";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { useGasData } from "./hooks/useGasData";

const App: React.FC = () => {
  const data = useGasData(true);

  const latest = data[data.length - 1];
  const analysis = latest
    ? (latest.NH3_ppm > 25 ||         // Ammonia
      latest.CO2_ppm > 1000 ||       // Carbon dioxide
      latest.C2H5OH_ppm > 50 ||      // Alcohol
      latest.C7H8_ppm > 10 ||        // Toluene
      latest.C3H6O_ppm > 25 ||       // Acetone
      latest.C6H6_ppm > 10 ||        // Benzene
      latest.Smoke_ppm > 150)        // Smoke
      ? "⚠️ Dangerous or elevated gas levels detected. Immediate action may be required: ensure ventilation, check sources, and evacuate if necessary."
      : "✅ Air quality appears within safe limits across all monitored gases."
    : "Awaiting data...";

  return (
    <>
      <h2 className="mb-3 text-center">Air Quality Detection, Monitoring and Analysis</h2>

      <div className="dashboard-grid">
        <Card className="analysis-card p-3 mb-0 shadow-sm">
          <h5>System Analysis</h5>
          <p>{analysis}</p>
        </Card>

        <Card className="table-card p-3 shadow-sm">
          <h5>Recent Readings</h5>
          <div className="table-container">
            <Table striped bordered hover responsive>
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>Alcohol (ppm)</th>
                  <th>Acetone (ppm)</th>
                  <th>Benzene (ppm)</th>
                  <th>Toluene (ppm)</th>
                  <th>Carbon dioxide (ppm)</th>
                  <th>Ammonia (ppm)</th>
                  <th>Smoke (ppm)</th>
                </tr>
              </thead>
              <tbody>
                {data.map((row) => (
                  <tr key={row.id}>
                    <td>{new Date(row.timestamp).toLocaleString()}</td>
                    <td>{row.C2H5OH_ppm.toFixed(2)}</td>
                    <td>{row.C3H6O_ppm.toFixed(2)}</td>
                    <td>{row.C6H6_ppm.toFixed(2)}</td>
                    <td>{row.C7H8_ppm.toFixed(2)}</td>
                    <td>{row.CO2_ppm.toFixed(2)}</td>
                    <td>{row.NH3_ppm.toFixed(2)}</td>
                    <td>{row.Smoke_ppm.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Card>

        <Card className="graph-card p-3 mb-0 shadow-sm">
          <h5>Gas Levels Over Time</h5>
          <div className="chart-area">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="timestamp" tickFormatter={(t) => new Date(t).toLocaleTimeString()} />
                <YAxis />
                <Tooltip labelFormatter={(t) => new Date(t).toLocaleString()} />
                <Legend />
                <Line type="monotone" dataKey="C2H5OH_ppm" stroke="#FF4D4D" name="Alcohol (ppm)" />
                <Line type="monotone" dataKey="C3H6O_ppm" stroke="#4D79FF" name="Acetone (ppm)" />
                <Line type="monotone" dataKey="C6H6_ppm" stroke="#00C49F" name="Benzene (ppm)" />
                <Line type="monotone" dataKey="C7H8_ppm" stroke="#FFBB28" name="Toluene (ppm)" />
                <Line type="monotone" dataKey="CO2_ppm" stroke="#dbff4dff" name="Carbon dioxide (ppm)" />
                <Line type="monotone" dataKey="NH3_ppm" stroke="#ff4ddeff" name="Ammonia (ppm)" />
                <Line type="monotone" dataKey="Smoke_ppm" stroke="#450070ff" name="Smoke (ppm)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </>
  );
};

export default App;
