
import { Router } from "express";
import { info } from "../../controllers/infoController.js";

const v1Router = Router();

v1Router.get('/info',info)





export default v1Router;