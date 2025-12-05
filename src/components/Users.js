import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

const Users = () => {
  let [data, setData] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const data = await fetch("https://jsonplaceholder.typicode.com/users");
      const jsondata = await data.json();
      setData(jsondata);
    }
    fetchData();
  }, []);
  console.log(data);
  return (
    <div>
      <div>Users</div>
      <div className="list1">
        {data.map((item) => {
          return (
            <NavLink to={`/app/users/${item.id}`} className="list2">
              {item.name}
            </NavLink>
          );
        })}
      </div>
    </div>
  );
};

export default Users;
