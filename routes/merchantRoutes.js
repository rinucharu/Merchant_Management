const express=require('express')
const protect=require('../middlewares/authMiddleware')
const { createMerchant, getAllMerchants, getSingleMerchant, updateMerchant, deleteMerchant } = require('../controllers/merchantController')
const router=express.Router()

router.post('/merchants',protect,createMerchant)
router.get('/merchants',protect,getAllMerchants)
router.get('/merchants/:id',protect,getSingleMerchant)
router.patch('/merchants/edit/:id',protect,updateMerchant)
router.delete('/merchants/:id',protect,deleteMerchant)

module.exports=router