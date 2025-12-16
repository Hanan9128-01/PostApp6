import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {Button,Col,Container,Row,Input} from "reactstrap";
import {savePost} from "../Features/PostSlice"

const SharePosts = () => {
  const {user} = useSelector( state => state.users) //1
  const [postMsg ,setPost] = useState('')//2
  

  const dispatch = useDispatch()
  const postHandle = () => {
    if(!postMsg) {
      alert("Plase entre your Massage")
    return 
    }
    
    const email = user.email
    const postData ={postMsg , email}
    dispatch(savePost(postData))
    setPost("")
  }

  return (
    <Container>
      <Row>
        <Col>
          <Input
            id="share"
            name="share"
            placeholder="Share your thoughts..."
            type="textarea"
            onChange={e => setPost(e.target.value)}
          />
          <Button onClick={postHandle}> PostIT </Button>
        </Col>
      </Row>
    </Container>
  );
};

export default SharePosts;
