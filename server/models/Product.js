const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
    name:{
        type:String,
        required:true,
        trim:true
    },
    quantity:{
        type:Number,
        required:true,
        min:0,
        validate:{
            validator:Number.isSafeInteger,
            message:"Quantity whole number honi chaiye "
        }
    }
},
{timestamps:true}
);

module.exports = mongoose.model("Product",productSchema);