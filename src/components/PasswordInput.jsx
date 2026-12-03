import { useState } from "react";

// Ye ek component hai jo useState hook use karta hai
function PasswordInput() {
  // password = jo user type kare
  const [password, setPassword] = useState("");
  // showPassword = true (dikhao) ya false (chupao)
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="card">
      <h1>Show / Hide Password</h1>

      <div className="input-box">
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password likho"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={() => setShowPassword(!showPassword)}>
          {showPassword ? "Hide" : "Show"}
        </button>
      </div>

      <p>Tumne likha: {password.length} characters</p>
    </div>
  );
}

export default PasswordInput;
