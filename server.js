const WebSocket = require('ws');

// Gunakan port yang didefinisikan dalam kode ESP32-CAM (Source [1])
// Video menyebutkan akses dilakukan melalui port 8000 (Source [2])
const PORT = 8000;
const wss = new WebSocket.Server({ port: PORT });

console.log(`Server Websocket berjalan di port ${PORT}`);

wss.on('connection', (ws) => {
    console.log('Koneksi baru berhasil tersambung.');

    ws.on('message', (data) => {
        // ESP32 mengirimkan frame buffer kamera sebagai data binary (Source [1])
        // Server menerima data tersebut (baik gambar maupun data sensor)
        
        // Broadcast: Kirim data ke semua klien yang terhubung (Source [2])
        // Ini memungkinkan browser melihat stream video secara real-time
        wss.clients.forEach((client) => {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
                client.send(data);
            }
        });
    });

    ws.on('close', () => {
        console.log('Koneksi terputus.');
    });
});