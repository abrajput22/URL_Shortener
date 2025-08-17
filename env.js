
import { z } from "zod";
import dotenv from "dotenv";
dotenv.config();

const obj1 = {
  PORT: z.coerce.number().default(3222), 
  MONGODB_URI: z.string(),
  MONGODB_DATABASE_NAME: z.string(),
};

const result = z.object(obj1).safeParse(process.env);

if (!result.success) { 
  console.error("❌ Invalid environment variables:", result.error.format());
  process.exit(1);
}

export const env=result.data; 
console.log("✅ Environment variables loaded successfully!");   

