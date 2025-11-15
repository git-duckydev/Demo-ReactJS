//import { flatMap } from "lodash";
import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
const Login = () => {
const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isShowPassword,setIsShowPassword] = useState(false)
    
        
    
  return (
    <>
      <div className="login-container col-12 col-sm-4">
        <div className="title">Log in</div>
        <div className="lable">Email or username</div>
        <input
          type="text"
          placeholder="Email or username"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <div className="input-password">
                  <input
                      type={isShowPassword === true ? "text": "password"}
            placeholder="Password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
            }}
          />
                  <i className={isShowPassword === true ? "fa-solid fa-eye-slash" : "fa-solid fa-eye"}
                  onClick={() => setIsShowPassword(!isShowPassword)}></i>
        </div>

        <button className={email && password ? "active" : ""} disabled={email && password ? false : true}>
          Login
        </button>
        <div className="back">
                  <i className="fa-solid fa-backward"></i>Go back
        </div>
      </div>
    </>
  );
};
export default Login;
