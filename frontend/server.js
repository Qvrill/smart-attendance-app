const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000; 

app.use(cors()); 
app.use(express.json()); 

let dbIzin = [
    {
        id: 1678886400000,
        tipe: "Cuti Tahunan",
        mulai: "2024-12-20",
        selesai: "2024-12-22",
        status: "Approved"
    },
    {
        id: 1678972800000,
        tipe: "Sakit",
        mulai: "2025-01-10",
        selesai: "2025-01-10",
        status: "Rejected"
    }
];

console.log("Server API sedang berjalan...");

app.get('/api/izin', (req, res) => {
    console.log("Menerima request GET /api/izin");
    const sortedData = dbIzin.sort((a, b) => b.id - a.id);
    res.json(sortedData);
});

app.post('/api/izin', (req, res) => {
    console.log("Menerima request POST /api/izin:", req.body);
    
    const newRequest = {
        id: Date.now(), 
        tipe: req.body.tipe,
        mulai: req.body.mulai,
        selesai: req.body.selesai,
        status: 'Pending' 
    };


    dbIzin.push(newRequest);
    
  
    res.status(201).json(newRequest);
});


app.delete('/api/izin/:id', (req, res) => {
    const id = parseInt(req.params.id);
    console.log(`Menerima request DELETE /api/izin/${id}`);

    dbIzin = dbIzin.filter(req => req.id !== id);

    res.json({ message: 'Pengajuan berhasil dibatalkan' });
});

app.listen(port, () => {
    console.log(`Server CRUD Absensi berjalan di http://localhost:${port}`);
});