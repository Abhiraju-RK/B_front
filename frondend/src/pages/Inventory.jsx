import { useEffect, useState } from "react";
import API from "../api/Axios";


export default function Inventory(){
    const [item,setItem]=useState([]);

    useEffect(()=>{
        API.get("inventory/")
        .then(res=>setItem(res.data))
        .catch(err=> console.log(err));
    },[]);

    return(
        <div style={container}>
      <h2>📦 Inventory</h2>

      <table style={table}>
        <thead>
          <tr>
            <th>Type</th>
            <th>Quantity</th>
            <th>Threshold</th>
          </tr>
        </thead>

        <tbody>
          {item.map((i) => (
            <tr key={i.id}>
              <td>{i.item_type}</td>
              <td>{i.quantity}</td>
              <td>{i.threshold}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const container = { padding: "20px" };
const table = { width: "100%", borderCollapse: "collapse" };

