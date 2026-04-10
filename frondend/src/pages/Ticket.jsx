import { useEffect, useState } from "react";
import API from '../api/Axios';

export default function Ticket(){
    const [tickets, setTickets] = useState([]);
    const [assets, setAssets] = useState([]);   // ✅ list
    const [issue, setIssue] = useState("");
    const [asset, setAsset] = useState("");     // ✅ selected ID

    const fetchTickets = () => {
        API.get('repair/').then(res => setTickets(res.data));
    };

    const fetchAssets = () => {
        API.get('assets/').then(res => {
            setAssets(res.data.results || res.data);
        });
    };

    useEffect(() => {
        fetchTickets();
        fetchAssets();   // 🔥 important
    }, []);

    const createTicket = async () => {
        try {
            await API.post('repair/', {
                asset: Number(asset),
                issue: issue
            });

            setIssue("");
            setAsset("");
            fetchTickets();

        } catch (err) {
            console.log(err.response?.data);
            alert("Error creating ticket");
        }
    };

    return(
        <div style={container}>
            <h2>🎫 Ticket Page</h2>

            <input
                style={input}
                placeholder="Enter issue"
                value={issue}
                onChange={(e)=>setIssue(e.target.value)}
            />

            {/* ✅ FIXED DROPDOWN */}
            <select
                style={input}
                value={asset}
                onChange={(e) => setAsset(e.target.value)}
            >
                <option value="">Select Asset</option>
                {assets.map(a => (
                    <option key={a.id} value={a.id}>
                        {a.name}
                    </option>
                ))}
            </select>

            <button style={button} onClick={createTicket}>
                Create Ticket
            </button>

            {/* 🔥 TICKET LIST */}
            {tickets.map(t =>(
                <div key={t.id} style={card}>
                    <p><b>Issue:</b> {t.issue}</p>
                    <p><b>Status:</b> {t.status}</p>
                </div>
            ))}
        </div>
    );
}

/* 🎨 STYLES */

const container = {
    padding: "20px",
    maxWidth: "500px",
    margin: "auto"
};

const input = {
    display: "block",
    width: "100%",
    marginBottom: "10px",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc"
};

const button = {
    padding: "10px",
    width: "100%",
    background: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
};

const card = {
    background: "#fff",
    margin: "10px 0",
    padding: "10px",
    borderRadius: "8px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
};