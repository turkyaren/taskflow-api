const express = require('express');
const taskRoutes = require('./src/routes/taskRoutes');
const logger = require('./src/middlewares/logger');

const app = express();
const PORT = 3000;

// Middlewareler
app.use(express.json());
app.use(logger);

// Ana rota yönlendirmesi
app.use('/tasks', taskRoutes);

// 404 hata yakalama
app.use((req, res) => {
  res.status(404).json({ error: 'İstenen endpoint bulunamadi.' });
});

// Sunucuyu başlat
app.listen(PORT, () => {
  console.log(`Sunucu http://localhost:${PORT} adresinde calisiyor...`);
});
