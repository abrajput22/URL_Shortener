import mongoose from 'mongoose';
let mongoosedbName="mongoose_database";
await mongoose.connect(`mongodb+srv://abhishek_rajput:ram20042004@cluster0.zmi2c.mongodb.net/${mongoosedbName}?retryWrites=true&w=majority&appName=Cluster0`); 
mongoose.set("debug",true);

const userSchema = new mongoose.Schema({
    name:{type:String,required:true},
    age: {type:Number,required:true},
    rollno:{type:Number,required:true,unique:true},
    update_date:{type:Date,default:Date.now()}
});

userSchema.pre("save",function(next){
        this.update_date=Date.now();
        next();
});

//mongoose middleware (pre hook )
userSchema.pre(["updateOne","findOneAndUpdate"],function(next){
    this.set({update_date:Date.now()}); 
    next();
});

const Users=mongoose.model("user",userSchema);

//await Users.create({name:"john",age:26,rollno:1023333});

 
await Users.findOneAndUpdate({name:"John Doe"},{$set:{age:42}});  
//console.log(data);    


let collection=await Users.find({}); 
console.log(collection);
await mongoose.disconnect();
