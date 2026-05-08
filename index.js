const express = require('express');
const routes = require('./routes/client/index.router');
require('dotenv').config();
const connect = require('./confic/database')
const app = express();
const port = process.env.PORT;

connect.connect()
app.set('view engine', 'pug');
app.set('views', './views');

app.use(express.static('public'));
routes(app);

app.listen(port, () => {
    console.log(`Đang chạy ở cổng ${port}`);
});
