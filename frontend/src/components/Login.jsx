import React, { useState, useEffect } from "react";

const Login = ({ userInfo, setUserInfo, setStep }) => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const getUser = async (username) => {
    try {
      const response = await fetch(`http://localhost:8080/users/${username}`);
      const data = await response.json();
      //console.log(data);
      setUserInfo(data); // still update state if needed
      return data; // return the user to be used in calling function
    } catch (error) {
      console.error("Error fetching user:", error);
      return null;
    }
  };

  // Handle the form submission for login
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const user = await getUser(formData.username); // now we have the data!
      if (!user) {
        alert("User not found.");
        return;
      }

      if (formData.password === user[0].password) {
      const body = {
          id: user[0].id,
          username: user[0].username,
          email: user[0].email,
          password: user[0].password,
          isLoggedIn: 1,
          isAdmin: user[0].isAdmin,
        };
      //console.log(JSON.stringify(body));
      
      const response = await fetch(`http://localhost:8080/users/${user[0].id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();
      if (response.ok) {
        alert("Successfully logged in!");
        setStep("artists");
        setUserInfo(body);
      } else {
        alert(data.error);
      }
      } else {
        alert("Incorrect password");
      }
    } catch (err) {
      console.error("Login request failed:", err);
      alert("An error occurred. Please try again.");
    }
  };

  return (
    <div
      style={{
        fontFamily: "Arial",
        padding: "2rem",
        maxWidth: "400px",
        margin: "auto",
      }}
    >
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="username" className="form-label">
            Username
          </label>
          <input
            type="text"
            className="form-control"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Enter your username"
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <input
            type="password"
            className="form-control"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
          />
        </div>
        <div className="d-grid">
          <button type="submit" className="btn btn-primary">
            Login
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;
