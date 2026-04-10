import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [data, SetData] = useState({
    username: "",
    password: ""
  });

  const login = async () => {
    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/token/",
        data
      );
      localStorage.setItem("token", res.data.access);
      window.location.href = "/dashboard"; // ✅ fixed path
    } catch (err) {
      console.log(err.response?.data);
      alert("Invalid Credentials");
    }
  };

  // 🔥 Internal styles
  const styles = {
    container: {
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#f4f6f9",
    },
    formBox: {
      backgroundColor: "#fff",
      padding: "30px",
      borderRadius: "10px",
      width: "300px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      textAlign: "center",
    },
    heading: {
      marginBottom: "20px",
    },
    input: {
      width: "100%",
      padding: "10px",
      margin: "10px 0",
      border: "1px solid #ccc",
      borderRadius: "6px",
      outline: "none",
    },
    button: {
      width: "100%",
      padding: "10px",
      marginTop: "15px",
      backgroundColor: "#28a745",
      color: "#fff",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.formBox}>
        <h2 style={styles.heading}>Login</h2>

        <input
          type="text"
          style={styles.input}
          placeholder="Enter your username"
          onChange={(e) =>
            SetData({ ...data, username: e.target.value })
          }
        />

        <input
          type="password"
          style={styles.input}
          placeholder="Enter your password"
          onChange={(e) =>
            SetData({ ...data, password: e.target.value })
          }
        />

        <button
          style={styles.button}
          onClick={login}
          onMouseOver={(e) => e.target.style.backgroundColor = "#218838"}
          onMouseOut={(e) => e.target.style.backgroundColor = "#28a745"}
        >
          Login
        </button>
      </div>
    </div>
  );
}