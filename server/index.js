import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bcrypt from 'bcrypt' ///

import UserModel from "./Models/UserModel.js"; ////1
import PostModel from "./Models/PostModel.js"; // 2
import dotenv from 'dotenv' //3

dotenv.config() //4

const app = express();
app.use(express.json());
app.use(cors());

//1Database connection  Back Quckte
const conster =`mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_USEPASSWORD}@postitapp.4ppd2eo.mongodb.net/${process.env.DB_NAME}?appName=PostITApp`;
mongoose.connect(conster)//2 

//5express post method to handle http request and save posted massage
app.post("/savePost" , async(req , res ) => {
  try{
    const { postMsg , email} = req.body
    const post = new PostModel({postMsg , email })
    await post.save();
    res.send({post: post ,
              msg: " Post is added .."}) 
  }
  catch(error){
    console.log(error)
    res.status(500).send({msg : "An error occurrd"})
  }
}) 

//2express post method to handle http request  register data into userInfos collection
app.post("/registerUser" , async(req , res ) => {
  try{
    const {name , email , password} = req.body///
    const hashPwd = await bcrypt.hash(password,10)//
    const user = new UserModel({name , email , password :hashPwd })
    await user.save()//
    res.send({user: user , msg: "document saved"}) // this massge in new request
  }
  catch(error){
    console.log(error)
    res.status(500).send({msg : "An error occurrd"})
  }
}) 

//3express post method to handle http post  request  and authenticaite a user 
app.post("/login" , async( req , res ) => {
  try{
    const {email , password} = req.body
    const user = await UserModel.findOne({email : email})
    if(!user) // user empty user = ""
      res.status(401).send({msg : "Invaild email"})

    else{
        //email is vaild
        const hashPwd = await bcrypt.compare(password , user.password)
        
        if(!hashPwd) // passsword incorrect
          res.status(401).send({msg : "Password is incorrect"})

        else // passord is correct 
        res.status(200).send({user : user , msg : "Authentication succsesful"})
    }
  }

  catch(error){
    console.log(error)
  }
})

//4 express 
app.post("/logout" , async(req , res) => {
  res.status(200).send({msg : "LogOut succsesful "})
})

//6express method to handle http get request to get all the post
app.get("/getPosts" , async(req , res) => {

  try{
    const posts = await PostModel.find().sort({ createdAt : -1});
    const count = await PostModel.countDocuments()
    res.send({ posts:posts, count:count})
  }
  catch(error){
    res.status(500).send({msg : "Error "})
  }
})

//7express method to handle http Put request to get all the post
app.put("/likePost" , async(req , res) => {
  try{
    const {postId , userId} = req.body
    const postToUpdate = await PostModel.findOne({_id : postId})
    if(!postToUpdate)
      return res.send(404).send({ msg : "Post No Found"})

    const userIndex = postToUpdate.likes.users.indexOf(userId) /// 
    if(userIndex !== -1){
      //User not Like Post . increase and insert userId users array
      const updatePost = await PostModel.findOneAndUpdate(
         {_id : postId},
         {
          $inc : {"likes.count" : 1 },
          $addToSet : {"likes.users" : userId}
        },
        {new:true}
      )
      res.status(200).send({post : updatePost, msg : "Post like"})
    }
    else {
       //User  Like Post . decrease count and remove userId from users array
       const updatePost = await PostModel.findOneAndUpdate(
         {_id : postId},
         {
          $inc : {"likes.count" : -1 },
          $pull : {"likes.users" : userId} //  $pull remover userId from array
        },
        {new:true}
      )
      res.status(200).send({post : updatePost, msg : "Post unlike"})
    }
  }
  catch(error){
    console.log(error)
    res.status(500).send({msg : "Error "})
  }
})

app.listen(process.env.PORT, () => {
  console.log("You are connected with db");
});


