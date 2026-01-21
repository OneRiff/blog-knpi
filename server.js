import app from "./src/app.js";
import "dotenv/config"
import connectDB from "./src/config/db.js";

connectDB()

app.listen(process.env.PORT, ()=>{
    console.log(`🚀 Server running at ${process.env.PORT}`)
})