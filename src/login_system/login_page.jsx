import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { GetUser } from '../slice';

const Login = ({ setIsLoggedIn }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setemail] = useState('');
  const [password, setpassword] = useState('');

  async function LoginUser() {
    const LoginAction = await dispatch(GetUser({ email, password }));

    if (GetUser.fulfilled.match(LoginAction)) {
      const res = LoginAction.payload;
      if (res) {
        localStorage.setItem("apna_userdetail", JSON.stringify(res.output));
        localStorage.setItem("apna_userloggin", JSON.stringify(true));
        localStorage.setItem("apna_token", res.token);

        setIsLoggedIn(true); // ✅ updates state instantly
        navigate('/item');
      } else {
        console.log("data not found");
      }
    }
  }

  return (
    <div>
        <div>
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setemail(e.target.value)} />
        </div>
        <div>
            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setpassword(e.target.value)} />
        </div>
        <div>
            <button onClick={LoginUser}>Login</button>
        </div>
    </div>
  );
};

export default Login;
