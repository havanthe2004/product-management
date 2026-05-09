const dashboardRoutes = require("./dashboard.route");
const productRoutes = require("./products.route");
const systemconfig = require("../../confic/systemconfig")

module.exports = (app) => {
    const PATH_ADMIN = systemconfig.prefixAdmin;
    app.use(PATH_ADMIN + "/dashboard", dashboardRoutes)
    app.use(PATH_ADMIN + "/products", productRoutes)
}