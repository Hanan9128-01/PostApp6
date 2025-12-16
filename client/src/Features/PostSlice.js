
import {createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

//3
export const likePost = createAsyncThunk(
  "posts/likePost" , async(postData) => {
    try{
      const {postId , userId} = postData
      const response = await axios.put(`${process.env.REACT_APP_SERVER_URL}/likePost` ,{postId , userId})
      const post = response.data.post
      return post
    }
    catch(error){
      console.log(error)
    }
  })

//2
export const getPosts = createAsyncThunk(
  "posts/getPosts" , async() => {

    try{
      const response = await axios.get(`${process.env.REACT_APP_SERVER_URL}/getPosts`)
      const posts = response.data.posts
      const count = response.data.count
      return {posts , count}
    }

    catch(error){
      console.log(error)
    }
  }
)
//1
export const savePost = createAsyncThunk(
  "posts/savePost",  // from index 
  async (postData) => {
  
    try{
      const{postMsg , email  } = postData // data from index server 
      const response = await axios.post(`${process.env.REACT_APP_SERVER_URL}/savePost`,
        {postMsg , email})

        const post = response.data.post  // from index user: user
        const msg = response.data.msg
        return{post , msg}
      
      }
    
    catch(error){
      console.log(error)
      const msg = error.response.data.msg
      return (msg)
     
    }
  }
)


export const postSlice = createSlice({
  name: "posts", //name of the state
  initialState : {
      status : "idle", // no action
      posts : [],
      comments : [],
      likes : [] 
    },

     // initial value of the state
  reducers: {},
  
  extraReducers:(builder) => {
    builder
    .addCase(savePost.pending,  (state) => {state.status = "pending"})
    .addCase(savePost.fulfilled,(state , action) => { 
      state.status = " success"
      state.posts.unshift(action.payload.post)
     
    })
    .addCase(savePost.rejected, (state, action) => {
      state.status = "rejected"
    })
    .addCase(getPosts.pending,  (state) => {state.status = "pending"})
    .addCase(getPosts.fulfilled,(state , action) => { 
      state.status = " success"
      state.posts = action.payload.posts
     
    })
    .addCase(getPosts.rejected, (state) => {
      state.status = "rejected"
    })

    .addCase(likePost.pending,  (state) => {state.status = "pending"
    })
    .addCase(likePost.fulfilled,(state , action) => {  
      state.status = " success"  
      const updateIndex = state.posts.findIndex(post => post._id === action.payload._id)
       state.posts[updateIndex].likes = action.payload.likes
    })
    .addCase(likePost.rejected, (state) => {  state.status = "rejected"  })
  }
})



export default postSlice.reducer;
