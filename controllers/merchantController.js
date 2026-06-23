const Merchant = require("../models/merchantModel");
const Category = require("../models/categoryModel");
const generateRegistrationNumber=require('../utils/generateRegistrationNumber')

const createMerchant = async (req, res) => {
  try {
    const {
      shopName,
      phoneNumber,
      ownerName,
      category,
    } = req.body;

    if (
      !shopName ||
      !phoneNumber ||
      !ownerName ||
      !category
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const categoryExists = await Category.findById(
      category
    );

    if (!categoryExists) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    const registrationNumber =
      generateRegistrationNumber();

    const merchant = await Merchant.create({
      shopName,
      phoneNumber,
      ownerName,
      registrationNumber,
      category,
    });

    res.status(201).json({
      success: true,
      message: "Merchant added successfully",
      data: merchant,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// get All merchants
const getAllMerchants = async (req, res) => {
  try {
    const merchants = await Merchant.find().populate("category");

    res.status(200).json({
      success: true,
      count: merchants.length,
      data: merchants,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// get single merchant
const getSingleMerchant = async (req, res) => {
  try {
    const { id } = req.params;

    const merchant = await Merchant.findById(id).populate("category");

    if (!merchant) {
      return res.status(404).json({
        success: false,
        message: "Merchant not found",
      });
    }

    res.status(200).json({
      success: true,
      data: merchant,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// update merchant
const updateMerchant=async(req,res)=>{
  try {
    const {id}=req.params
     const merchant =await Merchant.findByIdAndUpdate(id,req.body,{new:true,runValidators:true})

     if (!merchant) {
      return res.status(404).json({success:false,
        message:"Merchant not found"
      })
     }

     res.status(200).json({
      success:true,
      message:"Merchant updated successfully",
      data:merchant
     })
    } catch (error) {
     res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

// delete merchant
const deleteMerchant=async(req,res)=>{
  try {
    const {id}=req.params

    const merchant=await Merchant.findByIdAndDelete(id)

    if (!merchant) {
      return res.status(404).json({
        success:false,
        message:"Merchant not found"
      })
    }

    res.status(200).json({
      success:true,
      message:"Merchant deleted successfully"
    })
  } catch (error) {
    res.status(500).json({
      success:false,
      message:error.message
    })
  }
}

module.exports = { createMerchant, getAllMerchants, getSingleMerchant ,updateMerchant,deleteMerchant};
