const mongoose = require("mongoose");

const noteSchema = mongoose.Schema({
   
        Title:{
            type:String,
            required:true,
            unique:true
        },
        note:{
            type:String,
            required:true
        },
        category:{
           type:String,
           required:true
        }
    
})
const noteModel = mongoose.model("Note", noteSchema);
module.exports = noteModel;