import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SetupPin() {
  const [pin, setPin] = useState("");
  const navigate = useNavigate();

  const submitPin = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    fetch("http://localhost:4000/api/set-pin", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({ userId: user._id, pin }),
    })
      .then(res => res.json())
      .then(data => {
        alert("PIN created successfully!");
        navigate("/");
      })
      .catch(err => console.log(err));
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4">
      <h1 className="text-2xl font-bold">Ingrese su PIN</h1>

      <input
        type="password"
        maxLength={6}
        placeholder="Enter PIN (4–6 digits)"
        className="border px-4 py-2 rounded"
        value={pin}
        onChange={e => setPin(e.target.value)}
      />

      <button
        className="bg-indigo-600 text-white px-4 py-2 rounded"
        onClick={submitPin}
      >
        Continuar
      </button>
    </div>
  );
}

export default SetupPin;
