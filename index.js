const express = require('express');
const routes = require('./routes/client/index.router');
const routesadmin = require('./routes/admin/index.route');
const systemConfig = require("./confic/systemconfig")
require('dotenv').config();
const connect = require('./confic/database')
const app = express();
const port = process.env.PORT;

connect.connect()
app.set('view engine', 'pug');
app.set('views', './views');

app.locals.prefigAdmin = systemConfig.prefixAdmin;

app.use(express.static('public'));
routes(app);
routesadmin(app);

app.listen(port, () => {
    console.log(`Đang chạy ở cổng ${port}`);
});
