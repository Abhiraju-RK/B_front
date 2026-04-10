import { useState } from "react";
import axios from "axios";

export default function Register() {
  const [data, setData] = useState({
    username: "",
    password: "",
    role: "Employee"
  });

  const register = async () => {
    try {
      await axios.post("http://127.0.0.1:8000/api/register/", data);
      alert("User created");
      window.location.href = "/login";
    } catch (err) {
      console.log(err);
      alert("Error");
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
      backgroundColor: "#007bff",
      color: "#fff",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
    },
    heading: {
      marginBottom: "20px",
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.formBox}>
        <h2 style={styles.heading}>Register</h2>

        <input
          style={styles.input}
          placeholder="Username"
          onChange={(e) =>
            setData({ ...data, username: e.target.value })
          }
        />

        <input
          type="password"
          style={styles.input}
          placeholder="Password"
          onChange={(e) =>
            setData({ ...data, password: e.target.value })
          }
        />

        <select
          style={styles.input}
          value={data.role}
          onChange={(e) =>
            setData({ ...data, role: e.target.value })
          }
        >
          <option value="Employee">Employee</option>
          <option value="Admin">Admin</option>
        </select>

        <button style={styles.button} onClick={register}>
          Register
        </button>
      </div>
    </div>
  );
}