import {ApiResponce} from "../utils/api-Responce.js";
import { asyncHandler } from "../utils/async-handler.js";

/*
const healthcheck = async (req,res)=>{
    try {
        const user=await getUserFromDB();
        res.status(200).json(new ApiResponce(200,{message: "Server is running"}));
    } catch (error)
    {

    }
};*/

const healthcheck= asyncHandler(async(req,res)=>{
    res.status(200).json(new ApiResponce(200,{message: "Server is running"}));
});

export { healthcheck };