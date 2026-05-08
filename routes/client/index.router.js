const productsRouter = require('./product.router');
const homeRouter = require('./home.router');
const aboutRouter = require('./about.router');
const contactRouter = require('./contact.router')
module.exports = (app) => {
    app.use('/', homeRouter);

    app.use('/products', productsRouter);

    app.use('/about', aboutRouter);

    app.use('/contact', contactRouter);
};
