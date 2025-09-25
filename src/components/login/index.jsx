import { useEffect, useState } from 'react';
import './index.css';
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';

const Login = () => {

    const [allvalues, setvalues] = useState({
        username: "",
        password: "",
        errorMsg: ""
    });

    const navigate = useNavigate();

    const token = Cookies.get("myToken");

    const onSubmitUserDetails = async (e) => {
        e.preventDefault();

        const api = "https://apis.ccbp.in/login";

        const userDetails = {
            username: allvalues.username,
            password: allvalues.password
        }
        const options = {
            method: "Post",
            body: JSON.stringify(userDetails)
        }

        try {
            const response = await fetch(api, options);

            const data = await response.json();

            if (response.ok === true) {
                setvalues({ ...allvalues, errorMsg: "" });

                Cookies.set("myToken", data.jwt_token);

                navigate("/");
            }
            else {
                setvalues({ ...allvalues, errorMsg: data.error_msg });
            }

        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        if (token !== undefined) {
            navigate("/");
        }
    }, []);


    return (
        <div className='login-cont'>
            <form className='my-form' onSubmit={onSubmitUserDetails}>
                <div className='title'>
                    <h1>Login Form</h1>
                </div>
                <div className="form-group">
                    <label htmlFor="exampleInputEmail1">Username</label>
                    <input placeholder='rahul' type="text" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"
                        onChange={(e) => { setvalues({ ...allvalues, username: e.target.value }) }} />
                    <small id="emailHelp" className="form-text text-muted">We'll never share your details with anyone else.</small>
                </div>
                <div className="form-group">
                    <label htmlFor="exampleInputPassword1">Password</label>
                    <input placeholder='rahul@2021' type="password" className="form-control" id="exampleInputPassword1"
                        onChange={(e) => { setvalues({ ...allvalues, password: e.target.value }) }} />
                </div>

                <br />

                <button type="submit" className="btn my-btn">Submit</button>
                <br /><br />
                <h6 className='text-danger'>{allvalues.errorMsg}</h6>
            </form>
        </div>
    )
};

export default Login;
