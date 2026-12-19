const mongoose=require('mongoose');
const config=require("config");
const dbgr=require("debug")("development:mongoose");


mongoose.connect(`${config.get("MONGODB_URI")}/scatch`) //this tells to connect to the mongodb of local host, not the global so we will change this -  that means after deployment this will try to connect to the local host which wont be possible so it will fail to connect
//hence we put dynamic value here, by which we can connect the database dynamically

//this is not the ideal way because, suppose there are two servers in different locations, and for some reason  the server of one region is temporarily not working, then our node server will never be able to connect to mongoose and hence there will be error

//to make this run, we need to first write in console- export DEBUG=development:* which means we have set the envirnment variable named DEBUG whose value is development:*(means show all name spaces which are made as development:<something>)    and then run the application
//and if we dont want to print, then we set the value of DEBUG as blank,this way we can decide hwta we want to print and what not

.then(function(){
    // console.log("connected");
    dbgr("connected");
})
.catch(function(err){
    console.log(err);
})
module.exports=mongoose.connection; //this gives the whole control of the database scatch

