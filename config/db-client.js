import {env} from "../env.js";  
import {MongoClient} from "mongodb"; 
 
export const dbClient=new MongoClient(env.MONGODB_URI);
