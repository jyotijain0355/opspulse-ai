const express = require('express');
const app = express();

app.use(express.json());

// Basic CORS Support
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  next();
});

// Root Route
app.get('/', (req, res) => {
  res.json({
    project: "OpsPulse AI",
    status: "Healthy",
    version: "1.0.0",
    message: "OpsPulse AI Engine is live on Zerops!"
  });
});

// Health Check Endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: "UP", timestamp: new Date() });
});

// Operations Analysis AI Endpoint
app.post('/api/analyze', (req, res) => {
  const { logs, metric } = req.body;

  if (!logs && !metric) {
    return res.status(400).json({
      error: "Please provide 'logs' or 'metric' in request body."
    });
  }

  // Simulated OpsPulse AI Diagnostic Engine
  res.json({
    success: true,
    analysis: {
      status: "OPTIMAL",
      riskLevel: "LOW",
      summary: "System performance metrics look stable.",
      detectedIssues: [],
      recommendation: "Maintain current autoscaling parameters on Zerops."
    },
    timestamp: new Date()
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`OpsPulse AI Engine listening on port ${PORT}`);
});
