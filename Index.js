const express = require('express');
const app = express();
app.use(express.json());

app.post('/webhook', (req, res) => {
  const orderData = req.body;
  console.log('New Order Received:', orderData);

  // Here you'd add logic to forward the details to your vendors
  res.status(200).send('Order processed');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
