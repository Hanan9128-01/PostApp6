import { useEffect, useState } from "react";
import userimg from "../Images/user.png";
import { useSelector } from "react-redux";
import axios from 'axios'


const User = () => {
 const {user} = useSelector( state => state.users) //1

 //2 Location
 const [ip , setIp] = useState(null) 
 const [country , setCountry]= useState(null)
 const [region , setRegion] = useState(null)

 async function getGeoLocationDtae(){

  try{
    const response = await  axios.get(`${process.env.REACT_APP_LOCATION_API_KEY}`) //axios send http request 
    setIp(response.data.ip)  //store
    setCountry(response.data.location.country)
    setRegion(response.data.location.region)
  }
  catch(error){
    console.log(error)
  }
 }
 
 //3

 useEffect(() => {getGeoLocationDtae()} , [])

  return (
    <div>
      <img src={userimg} className="userImage" alt=""/>
      <p> 
      <h5> { user?.name}</h5>
      <h5> { user?.email}</h5>
      <h5>   {ip}       </h5>
      <h5>   {country}   </h5>
      <h5>   {region}    </h5>
      </p>
    </div>
  );
};

export default User;
