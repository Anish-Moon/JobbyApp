import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const  ProtectedRoute = (props)=>{

    const {Component} = props;

    let token = Cookies.get("myToken");

    let navigate = useNavigate();

    useEffect(()=>{
        if (token === undefined){
            navigate("/login")
        }
    },[]);

    return<Component/>
}
export default ProtectedRoute;