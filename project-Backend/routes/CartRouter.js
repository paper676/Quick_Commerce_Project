const express=require('express');
const { authUser } = require('../middlewares/AuthUser.js');
const { updatecart, getCart } = require('../controllers/CartController.js');
const CartRouter=express.Router();


CartRouter.post('/update',authUser,updatecart);
CartRouter.get('/get',authUser,getCart);

module.exports=CartRouter;