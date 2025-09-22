import {Router} from "express";
import { products } from "../utils/constant.mjs";

const router = Router();

router.get("/api/products",(req,res)=>{
    req.session.visited = true;
    console.log(req.session.id);
    const {query:{filter, value}} = req;
    if(filter && value){
        return res.send(products.filter(((product)=>product[filter].toLowerCase().includes(value))));
    }
    res.send(products);
})



router.get("/api/products/:id",(req,res)=>{
    const p_id = parseInt(req.params.id);
    if(isNaN(p_id)){
        return res.status(404).send({msg:"Invalid Id"});
    }

    const product = products.find((product)=>product.id === p_id);
    if(product){
        return res.send(product);
    }
    return res.status(404).send({msg:"Invalid Product"});
})

export default router;