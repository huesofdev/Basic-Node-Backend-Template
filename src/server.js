import express from "express";
import { PORT } from "./configs/serverConfig.js";
import router from "./routes/index.js";
import logger from "./configs/loggerConfig.js";

//express instance
const app = express();

//main router for apis
app.use('/api', router);

app.listen(PORT, ()=> {
    console.log(`Server Starte On PORT ${PORT}`);
})