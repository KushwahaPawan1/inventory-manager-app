const Product = require("../models/Product");

// Create a new product
const createProduct = async (req,res)=>{
    try{
        const {name,quantity} = req.body||{};

        if(typeof name!=='string'||!name.trim()){
            return res.status(400).json({message:"Product name required hai"});
        }

        if(!Number.isSafeInteger(quantity) || quantity<0){
            return res.status(400).json({
                message:"Quantity 0 ya usse bada whole number hona chaiye"
            });
        }

        const product=await Product.create({name,quantity});
        return res.status(201).json(product);
    }
    catch(error){
        console.log(error.message);
        return res.status(500).json({message:"Product save nhi hua "});
    }
};

const getAllProducts = async (req, res) => {
  try {
    const { maxStock } = req.query;
    const filter = {};

    if (maxStock !== undefined) {
      if (typeof maxStock !== "string" || !/^\d+$/.test(maxStock)) {
        return res.status(400).json({
          message: "maxStock 0 ya usse bada whole number hona chahiye"
        });
      }

      const limit = Number(maxStock);

      if (!Number.isSafeInteger(limit)) {
        return res.status(400).json({ message: "maxStock bahut bada hai" });
      }

      filter.quantity = { $lte: limit };
    }

    const products = await Product.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(products);
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({ message: "Products load nahi hue" });
  }
};
const changeStock = async (req, res) => {
  try {
    const { id } = req.params;
    const { action, quantity } = req.body || {};

    if (!/^[0-9a-f]{24}$/i.test(id)) {
      return res.status(400).json({ message: "Product ID valid nahi hai" });
    }

    if (action !== "in" && action !== "out") {
      return res.status(400).json({ message: 'Action "in" ya "out" hona chahiye' });
    }

    if (!Number.isSafeInteger(quantity) || quantity <= 0) {
      return res.status(400).json({ message: "Quantity positive whole number honi chahiye" });
    }

    const filter = { _id: id };
    let change = quantity;

    if (action === "out") {
      filter.quantity = { $gte: quantity };
      change = -quantity;
    } else {
      filter.quantity = { $lte: Number.MAX_SAFE_INTEGER - quantity };
    }

    const product = await Product.findOneAndUpdate(
      filter,
      { $inc: { quantity: change } },
      { new: true }
    );

    if (!product) {
      const exists = await Product.exists({ _id: id });

      if (!exists) {
        return res.status(404).json({ message: "Product nahi mila" });
      }

      const message = action === "out"
        ? "Itna stock available nahi hai"
        : "Quantity limit exceed ho jayegi";

      return res.status(409).json({ message });
    }

    return res.status(200).json(product);
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({ message: "Stock update nahi hua" });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    if (!/^[0-9a-f]{24}$/i.test(id)) return res.status(400).json({ message: "Product ID valid nahi hai" });
    const product = await Product.findByIdAndDelete(id);
    if (!product) return res.status(404).json({ message: "Product nahi mila" });
    return res.status(200).json({ message: "Product delete ho gaya", id });
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({ message: "Product delete nahi hua" });
  }
};

module.exports = { createProduct, getAllProducts, changeStock, deleteProduct };
