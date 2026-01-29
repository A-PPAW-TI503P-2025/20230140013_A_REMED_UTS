const express = require('express');
const bodyParser = require('body-parser');
const sequelize = require('./config/database');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = 3000;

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