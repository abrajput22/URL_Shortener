/*
import path from "path";
import fs from "fs/promises";

let datafile = path.join("data", "links.json"); 

export const loadlinks = async () => {
    try {
      let data = await fs.readFile(datafile, "utf-8");
      return JSON.parse(data || "{}");
    } catch (err) {
      return {}; // Return empty object if file is missing
    }
  };
  
export  const savelinks = async (links) => {
    await fs.writeFile(datafile, JSON.stringify(links, null, 2));
  };
  */

  



import {env} from "../env.js";  
import { dbClient } from "../config/db-client.js";

await dbClient.connect();

let dbname=env.MONGODB_DATABASE_NAME; 

const db=dbClient.db(dbname);
const shortenerCollection=db.collection("shorteners");  


export const loadlinks = async () => {
  try {
   return await shortenerCollection.find().toArray();  
  } catch (err) {
    console.log("error in load links");  
  }
};


export const savelinks = async ({Shortcode,Url}) => {
  console.log("inside save links to save-> ",shortcode,":",url);
  return await shortenerCollection.insertOne({shortcode:Shortcode,url:Url});
}; 


export const getLinkByShortcode=async (Shortcode) => {
  return await shortenerCollection.findOne({shortcode:Shortcode});
}
