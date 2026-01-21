import express from "express"
import cors from "cors"
import authroutes from "./routes/auth.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import articleRoutes from "./routes/article.routes.js"
import path from "path"
const app = express()

app.use(cors());
app.use(express.json())

app.use(
  '/uploads',
  express.static(path.join(process.cwd(), 'uploads'))
);

app.use("/api/auth", authroutes)
app.use("/api/categories", categoryRoutes)
app.use("/api/article",articleRoutes)


export default app
