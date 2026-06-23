const express=require('express')
const protect=require('../middlewares/authMiddleware')
const { addCategory } = require('../controllers/categoryController')


const router=express.Router()

router.post('/categories',protect,addCategory)


module.exports=router