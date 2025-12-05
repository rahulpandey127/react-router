import React from "react";
import { NavLink, Outlet, useParams } from "react-router-dom";

const Home = () => {
  const user = useParams();
  console.log(user.id);
  return (
    <div>
      <div className="home">
        Home
        <div
          style={{
            fontSize: "32px",
            background: "green",
            color: "white",
            padding: "20px 150px",
            width: "500px",
            margin: "auto",
            marginTop: "20px",
          }}
        >
          Welcome to Home Page
        </div>
      </div>
      <div className="lower">
        <div className="section1">
          <NavLink to="users" className="inner">
            Users
          </NavLink>
          <NavLink to="movies" className="inner">
            Movies
          </NavLink>
        </div>
        <div className="section2">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Home;
