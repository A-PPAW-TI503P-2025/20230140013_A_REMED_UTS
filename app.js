const express = require('express');
const bodyParser = require('body-parser');
const sequelize = require('./config/database');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send(`
        <div style="text-align: center; font-family: Arial;">
            <h1>📚 Library System Backend</h1>
            <p>Server is running correctly.</p>
            <p>Gunakan Postman untuk mengakses endpoint <code>/api/books</code></p>
        </div>
    `);
});

// Middleware Body Parser
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routing
app.use('/api', apiRoutes);

// Sinkronisasi Database & Start Server
// { force: false } artinya tabel tidak akan dihapus jika sudah ada
sequelize.sync({ force: false })
    .then(() => {
        console.log('Database & Tables synced!');
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch(err => console.log('Error syncing database:', err));