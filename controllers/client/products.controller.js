const Product = require('../../models/product.model')
module.exports.index = async (req, res) => {
    const data = await Product.find({
        status: "active",
        deleted: false
    });

    // data.forEach(item => {
    //     item.newPrice = (item.price * (100 - item.discountPercentage) / 100).toFixed(1)
    // });

    const listProduct = data.map(item =>{
         item.newPrice = (item.price * (100 - item.discountPercentage) / 100).toFixed(1)
         return item;
    })
    console.log(data)
    res.render("client/pages/products/index.pug",
        // { pageTitle: "Products Page", products: data });
        { pageTitle: "Products Page", products: listProduct });

};