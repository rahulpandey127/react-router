import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const UserDetails = () => {
    const user = useParams();

  let [data, setData] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const data = await fetch(
        `https://jsonplaceholder.typicode.com/users/${user.id}`
      );
      const jsondata = await data.json();
      setData(jsondata);
    }
    fetchData();
  }, []);
  console.log(data);
  return (
    <div className="userdetails">
      <div>User Details</div>
      <div className="container">
        <div className="item">
          <div className="left">Id:</div> <div className="right">{data.id}</div>
        </div>
        <div className="item">
          <div className="left">Name:</div>{" "}
          <div className="right">{data.name}</div>
        </div>
        <div className="item">
          <div className="left">Username:</div>{" "}
          <div className="right">{data.email}</div>
        </div>
        <div className="item">
          <div className="left">Phone :</div>{" "}
          <div className="right">{data.phone}</div>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
