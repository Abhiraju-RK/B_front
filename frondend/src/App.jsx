import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Assets from "./pages/Assets";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Chat from "./pages/ChatPage";
import Inventory from "./pages/Inventory";
import Table from "./pages/Table";
import Ticket from "./pages/Ticket";
import Profile from "./pages/profile";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Register />}/>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/assets" element={<Assets />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/ticket" element={<Ticket />}/>
        <Route path="/profile" element={<Profile />}/>
        <Route path="/table" element={<Table />}/>
      </Routes>
    </BrowserRouter>
  );
}