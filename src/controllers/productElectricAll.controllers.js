import { Error, modelNames } from "mongoose";
import { Product } from "../models/product.model.js";

import asyncHandler from "express-async-handler";
import { asyncHandler1 } from "../utils/asyncHandler.js";
console.log(typeof(`'Product',${Product}`));
 

const getElectricProduct = asyncHandler1(async(req,res)=>{    
    try{
    const products = await Product.find();
    console.log(products);
    res.send(products);} 
    catch(error){
        console.log('error')
        res.send('error')
    }
});

export  {getElectricProduct };




