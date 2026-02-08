import { useState } from "react";
import api from "../services/api";

export default function Agents() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");

  const addAgent = async () => {
    try {
      await api.post("/agents/add", {
        name,
        email,
        mobile,
        password
      });

      alert("Agent added successfully");

      setName("");
      setEmail("");
      setMobile("");
      setPassword("");
    } catch {
      alert("Error adding agent");
    }
  };

  return (
    <div>
      <h3>Add Agent</h3>

      <input
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <input
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />

      <input
        placeholder="Mobile with country code"
        value={mobile}
        onChange={e => setMobile(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <button onClick={addAgent}>Add Agent</button>
    </div>
  );
}
