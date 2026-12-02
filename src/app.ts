import express, {Application, Request, Response} from "express" ; 
import carRoutes from './routes/cars';
import { logRequest } from "./middleware/log.middleware";
import { swaggerSpec } from "./config/swagger";
import swaggerUi from 'swagger-ui-express';
import { errorHandler } from "./middleware/errorhandler.middleware";
import cors from 'cors';
import authRoutes from './routes/auth';
import cookieParser from 'cookie-parser';



//const PORT = env.port;

 

const app: Application = express();
app.use(cors( {origin: 'http://localhost:5050',   
  credentials: true})) //set as an environment variable



app.get("/ping", async (_req : Request, res: Response) => { 
    res.json({ 

 message: "hello from Zac"  ,
 message2: "hello from zac 2"

 }); 

}); 

app.get('/orange', async (_req : Request, res: Response) => {
    res.json({
        message: "orange is a fruit",
        message2: "orange is also a color",
        message3: "orange is also a programming language",
        message4: "i like oranges"
    });
});

app.get("/pong", (_req : Request, res: Response) => {
  console.log("Received request to /pong");
  throw new Error("Simulated error in /pong route");
});

app.get("/pung", async (_req : Request, res: Response) => {
  console.log("Received request to /pung");
   throw new Error("Simulated error in /pung route");
});
app.use(express.json()); 
app.use('/api/v1/auth', authRoutes);
app.use(cookieParser());
app.use((req, _res, next) => {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
})



app.use((_req, _res, next) => setTimeout(next, 2000));
 app.use('/api/v1/cars', logRequest, carRoutes); //tell app to use the carRoutes for any requests that start with /cars

    app.use(
    '/api-docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
    ); // serves swagger documentation at /api-docs

    app.use(errorHandler)


/*
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};
startServer();*/

export { app }; // export the app for testing purposes