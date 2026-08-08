

const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'))); // Express serves UI from /public folder

// Basic CORS Support
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  next();
});

// Health Check Endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: "UP", timestamp: new Date() });
});

// Operations Analysis AI Endpoint
app.post('/api/analyze', (req, res) => {
  const { logs, metric } = req.body;

  res.json({
    success: true,
    analysis: {
      status: "OPTIMAL",
      riskLevel: "LOW",
      summary: "System performance metrics look stable.",
      detectedIssues: logs || [],
      recommendation: "Maintain current autoscaling parameters on Zerops."
    },
    timestamp: new Date()
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`OpsPulse AI Engine listening on port ${PORT}`);
});
