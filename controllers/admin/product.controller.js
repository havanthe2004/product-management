const Product = require("../../models/product.model")
module.exports.index = async (req, res) => {
    const listProduct = await Product.find({
        deleted : false

    })

    console.log(listProduct)

      res.render("admin/pages/products/index.pug",{pageTitle: "Giới thiệu", products: listProduct})
}