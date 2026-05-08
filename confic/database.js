const mongoose = require("mongoose")
// require("dotenv").config()


module.exports.connect = async () => {
    try {
        await mongoose.connect(process.env.DATA);
        console.log("Kết nối database thành công!")
    }
    catch {
        console.log("Kết nối database thất bại!!")
    }
}