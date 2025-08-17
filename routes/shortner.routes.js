
import { Router } from "express";
import { postShortener,getShortenPage,redirectToShort} from "../controller/postShortener.controller.js";
const router=Router(); 


  // **Homepage Route - Load index.html with links**
  router.get("/", getShortenPage);
  
  router.get('/report',(req,res)=>{
    const students = [
      { name: "John Doe", age: 15, class: "10th" },
      { name: "Jane Smith", age: 14, class: "9th" },
      { name: "Mark Lee", age: 16, class: "11th" }
  ];
    res.render("report",{students});
  });

  // Redirect short URLs
  router.get("/:shortcode", redirectToShort);


  // Handle short URL creation
  router.post("/",postShortener);

 export const shortenerRoutes=router;