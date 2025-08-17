import express from "express";
import dotenv from "dotenv";
import { shortenerRoutes } from "./routes/shortner.routes.js"; 

dotenv.config(); 
const app = express();
const PORT=process.env.PORT;   

// Middleware
app.use(express.static("public",{index:false})); 
app.use(express.urlencoded({ extended: true }));

app.set("view engine","ejs"); 
//app.set("views","./views"); by default ejs set views=>view name folder 

app.use(shortenerRoutes);        


// Start server
app.listen(PORT, () => {
  console.log("Server running on port", PORT);  
});
