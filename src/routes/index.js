import { Router } from "express";
import v1Router from "./v1/index.js";
import { StatusCodes } from "http-status-codes";


const router = Router();

router.use('/v1', v1Router)

router.use('/v2', (req, res)=>{
    return res.status(StatusCodes.NOT_IMPLEMENTED).json({
        success: true,
        message: "this  route  is haven't implemented yet",
        error:{},
        data:{}
    })
})






export default router;