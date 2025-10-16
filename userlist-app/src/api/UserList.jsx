import React, { useEffect, useState } from "react";
import axios from "axios";

function UserList() {
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState("Loading users...");

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => setUsers(response.data))
      .catch(() => setMessage("Failed to fetch users"));
  }, []);

  if (!users.length) return <h2>{message}</h2>;

  return (
    <div>
      <h2>User List</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <strong>{user.name}</strong> <br />
            {user.email} <br />
            {user.phone}
            <hr />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
