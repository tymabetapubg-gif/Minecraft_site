const express = require('express');
const cors = require('cors');
const compression = require('compression');
const path = require('path');
const netApi = require('net-browserify');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(compression());

// Проверка, что сервер жив
app.get('/health', (req, res) => {
  res.json({ ok: true, proxy: 'online' });
});

// Сайт-лаунчер
app.use(express.static(path.join(__dirname, 'public')));

// Настоящий WebSocket -> TCP прокси для Minecraft-клиента (mcraft.fun / prismarine-web-client)
const proxyOptions = {
  allowOrigin: process.env.ALLOW_ORIGIN || '*'
  // Чтобы никто не использовал твой Railway как прокси для чужих портов,
  // можно раскомментировать строку ниже (оставит только стандартный порт MC 25565):
  // to: [{ port: 25565 }]
};
app.use(netApi(proxyOptions));

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Minecraft Web Proxy запущен на порту ${PORT}`);
});