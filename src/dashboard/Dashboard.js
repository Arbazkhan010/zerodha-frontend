import React,{useEffect}from "react";
import { Route, Routes,useNavigate } from "react-router-dom";

import Apps from "./components/Apps";
import Funds from "./components/Funds";
import Holdings from "./components/Holdings";

import Orders from "./components/Orders";
import Positions from "./components/Positions";
import Summary from "./components/Summary";
import WatchList from "./components/WatchList";
import { GeneralContextProvider } from "./components/GeneralContext";
//import { GeneralContextProvider } from "./GeneralContext"; 
import "../dashboard.css";
const Dashboard = () => {
     const navigate = useNavigate();
    
      useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
          navigate("/login");
        }
      }, [navigate]);



 return (
   <div className="dashboard-root">
   <div className="dashboard-container">
      <GeneralContextProvider>
          <WatchList />
      </GeneralContextProvider>
      <div className="content">
        <Routes>
          <Route index element={<Summary />} />
          <Route path="orders" element={<Orders />} />
          <Route path="holdings" element={<Holdings />} />
          <Route path="positions" element={<Positions />} />
          <Route path="funds" element={<Funds />} />
          <Route path="apps" element={<Apps />} />
        </Routes>
      </div>
    </div>
  </div>
  );
};

export default Dashboard;