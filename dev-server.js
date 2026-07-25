// Servidor de desarrollo LOCAL: solo sirve los archivos estáticos. No hay backend ni función
// serverless: el mapa consulta directo, desde el navegador, las teselas de CARTO/OpenStreetMap
// y (al hacer clic en "Leer más") la Wikipedia en español.
//
// Uso: node dev-server.js, luego abrir http://localhost:3000
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml',
  '.json': 'application/json', '.txt': 'text/plain',
};

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const filePath = path.join(__dirname, url.pathname === '/' ? 'index.html' : url.pathname);

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404);
      return res.end('No encontrado');
    }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream' });
    res.end(content);
  });
});

server.listen(PORT, () => console.log(`🌐 Servidor local en http://localhost:${PORT}`));
