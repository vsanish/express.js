import {users} from "../utils/constant.mjs"

export const getUserIndexId = (req,res,next)=>{
        const id = parseInt(req.params.id);
        if(isNaN(id)){
            return res.status(404).send({msg:"Bad Request,Invalid Id"});
        }
        const userIndex = users.findIndex((user)=>user.id === id);
        if(userIndex === -1){
            return res.status(404).send({msg:"user not found"});
        }
        req.userIndex = userIndex;
        req.userId =  id;
        next();
}

