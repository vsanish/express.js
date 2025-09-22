import {Router} from "express";
import {users} from "../utils/constant.mjs";
import {createUserValidationSchema} from "../utils/ValidationSchema.mjs";
import { validationResult, matchedData, checkSchema } from 'express-validator';
import { getUserIndexId }   from "../utils/middlewares.mjs";
import {User} from "../mongoose/schema/user.mjs";

const router = Router();




router.get("/api/users/:id",(req,res)=>{
    const id = parseInt(req.params.id);
    if(isNaN(id)){
        return res.status(404).send({msg:"Invalid Number"});
    }

    const user = users.find((user)=>user.id === id);
    if(user){
        return res.send(user);
    }
    return res.status(404).send({msg:"user not found"});
})



router.get("/api/users",(req,res)=>{

    console.log(req.signedCookies);

    if(req.signedCookies.User && req.signedCookies.User === "Admin"){
        const {query:{filter, value}} = req;
        // console.log(filter,value);
        if(filter && value){
            return res.send(users.filter(((user)=>user[filter].toLowerCase().includes(value))));
        }
        return res.send(users);
    }
    else{
        return res.send({msg:"You are not an Admin /You Cookie is Not Valid"});
    }    
});



router.post("/api/users",
    //validation---
    checkSchema(createUserValidationSchema),
    async(req,res)=>{
        const result = validationResult(req);
        // console.log(result);
    // console.log(req['express-validator#contexts']);
    if(!result.isEmpty()){
        return res.status(400).send({error:result.array()});
    }
    const body = matchedData(req);
    // const newUser = {id:users[users.length-1].id+1, ...body};
    // users.push(newUser);
    try{
        const newUser = new User(body);
        const savedUser = await newUser.save();
        return res.status(201).send(newUser);
    }
    catch(err){
        console.log(err);
        return res.status(400).send({msg:"User not Saved"});
    }
    

})



router.put("/api/users/:id",getUserIndexId,(req,res)=>{
        // const userIndex = req.userIndex;
        const {userIndex, id} = req;
        const {body} = req;
        users[userIndex] = {id: id, ...body}
        return res.status(200).send({msg:"Data Updated"});
})

router.patch("/api/users/:id",getUserIndexId,(req,res)=>{
    const userIndex = req.userIndex;
    const {body} = req;
    users[userIndex] = {...users[userIndex], ...body};
    return res.sendStatus(200);
})

router.delete("/api/users/:id",getUserIndexId,(req,res)=>{
    const userIndex = req.userIndex;
    console.log(userIndex);
    const {body} = req;
    users.splice(userIndex,1);
    return res.sendStatus(200);
})

router.get("/api/users/:id",(req,res)=>{
    const id = parseInt(req.params.id);
    if(isNaN(id)){
        return res.status(404).send({msg:"Invalid Number"});
    }

    const user = users.find((user)=>user.id === id);
    if(user){
        return res.send(user);
    }
    return res.status(404).send({msg:"user not found"});
})



export default router;