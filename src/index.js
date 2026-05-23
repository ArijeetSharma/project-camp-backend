import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./DB/DbConnection.js";

dotenv.config(
    {
        path:"./.env",
    }
);


const port=process.env.PORT||3000;



connectDB()
.then(()=>
{
    app.listen(port,()=>
{
   console.log(`Exmaple app listening on port https://localhost:${port} `);
}
);
})
.catch((err)=>{
    console.error("MongoDB connection error",err);
    process.exit(1);
});





