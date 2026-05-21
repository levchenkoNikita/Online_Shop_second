require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { port } = require('./config');
const db_server = require('./db');
const router = require('./router');
const models = require('./models/models');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', router);

const start = async () => {
    try {
        await db_server.authenticate();
        await db_server.sync();
        app.listen(port, () => console.log(`Server work on port ${port}`));
    } catch(e) {
        console.log(e);
    }
}

start();