import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import moment from "moment" ;
import {FaThumbsUp} from 'react-icons/fa6'
import {useNavigate} from "react-router-dom"
import { likePost,getPosts } from "../Features/PostSlice";


const Posts = () => {

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const {user,isLogin} =useSelector( state=> state.users)
  const {posts} = useSelector( state=> state.posts)

  async function handlePost(id){
    const postData = {postId:id , userId:user._id} // from index postId ,userId  //_id from down //user
    await dispatch(likePost(postData))
    dispatch(getPosts())
     }

  useEffect( () => {
    const fetcPost = () => {
      if(isLogin)
        dispatch(getPosts())
  }

    fetcPost()}
     ,[])

  return (
    <div className="postsContainer">
      <h1>Display Posts</h1>
      <table className="table table-info">
        <thead> </thead>
          <tbody>
            {
              posts.map((p , ixd) =>(
                <tr>
                  <td> {p._id} </td>
                  <td> {p.postMsg} </td>
                  <td> {p.email} </td>
                  <td> {p.createdAt} </td>
                  <td> {moment(p.createdAt).fromNow()}</td>
                   <p>
                  <a href="" onClick={() => handlePost(p._id)}>
                      <FaThumbsUp/>
                  </a>
                    {p.likes.count}
                   </p> 
                </tr>
              ))
            }
          </tbody>
      </table>
    </div> /* End of posts */
  );
};

export default Posts;
