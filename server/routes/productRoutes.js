const express =require("express");
const {createProduct,getAllProducts,changeStock,deleteProduct}=require("../controllers/productController");

const router=express.Router();

router.post("/",createProduct);
router.get("/",getAllProducts);
router.patch("/:id/stock", changeStock);
router.delete("/:id", deleteProduct);

module.exports = router;
