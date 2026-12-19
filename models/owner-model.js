const mongoose=require('mongoose');
const ownerSchema=mongoose.Schema({
    fullname:{
        type:String,
        minlength:3,
        trim:true,
    },
    email:String,
    password:String,
    products:{
        type:Array,
        default:[],
    },
    picture:String,
    gstin:String,
});
module.exports=mongoose.model("owner",ownerSchema);

//when you create a model and schema, their job is to create the schema and model and not to connect to databases.
//hence we should not connect to mongoose in this file as well as user-model.js both
//hence we connect it to the database in ./congif/mongoose-connection.js
