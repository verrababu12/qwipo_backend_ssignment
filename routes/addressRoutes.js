const express = require("express");
const router = express.Router();
const addressController = require("../controllers/addressController");

router.get(
  "/customers/:id/addresses",
  addressController.getAddressesByCustomer
);
router.post("/customers/:id/addresses", addressController.addAddress);
router.put("/addresses/:addressId", addressController.updateAddress);
router.delete("/addresses/:addressId", addressController.deleteAddress);

module.exports = router;
