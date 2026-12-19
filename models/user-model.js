const mongoose=require('mongoose');
const userSchema=mongoose.Schema({
    fullname:String,
    email:String,
    password:String,
    cart:{
        type:Array,
        default:[],
    },
    isAdmin:Boolean,
    orders:{
        type:Array,
        default:[],
    },
    contact:Number,
    picture:String
});
module.exports=mongoose.model("user",userSchema);

//when you create a model and schema, their job is to create the schema and model and not to connect to databases.
//hence we should not connect to mongoose in this file as well as owner-model.js both
//hence we connect it to the database in ./congif/mongoose-connection.js
