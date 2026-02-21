import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../slice';

const Dashboard = ({ setIsLoggedIn }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function Logout_User() {
    dispatch(logout());
    localStorage.setItem("apna_userloggin", JSON.stringify(false));
    localStorage.removeItem("apna_userdetail");
    localStorage.removeItem("apna_token");

    setIsLoggedIn(false); // ✅ updates state instantly
    navigate('/');
  }

  return (
    <div>
      <h4>Dashboard</h4>
      <button onClick={Logout_User}>LogOut</button>
    </div>
  );
};

export default Dashboard;
