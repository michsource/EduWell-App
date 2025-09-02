
// Placeholder backend server (Node.js / Express)
const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

app.get('/', (req, res) => {
  res.send('EduWell Backend API is running...');
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
