import express, { urlencoded } from "express";
import { PORT } from "./config/serverConfig.js";
import cors from 'cors'
import apiRouter from './routes/apiRoutes.js'
import morgan from "morgan";


const app = express();

app.use(morgan("common"));
app.use(express.json());            
app.use(express.urlencoded());
app.use(cors());


app.use('/api', apiRouter)

app.listen(PORT, () => {
    console.log("server is listening on port no. 3000");
    
})