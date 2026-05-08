const express = require("express");
const router = express.Router();

const contactController = require("../../controllers/client/contact.controller")
 
router.get('/',contactController.index);

module.exports = router;