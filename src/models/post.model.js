const { Type } = require('@google/genai');
const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    image:{
        type:String,
        require:true
    },
    caption:{
        type:String
    },
    user:{
        type:mongoose.Types.ObjectId,
        ref:"users"
    }
})

const postModel = mongoose.model("posts",postSchema)

module.exports = postModel;