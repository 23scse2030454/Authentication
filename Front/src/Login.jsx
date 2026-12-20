import { useState } from "react";
import axios from "axios";

function Login() {
  const [msg, setMsg] = useState("");

  let handleLogin = (e) => {
    e.preventDefault();

    let logindata = {
      email: e.target.email.value,
      password: e.target.password.value,
    };

    axios.post("http://localhost:2000/api/auth/login", logindata)
      .then((res) => {
        console.log(res.data);
        localStorage.setItem("token", res.data.token);
        setMsg("Login Successfully!");
        e.target.reset();
      })
      .catch((err) => {
        console.log(err);
        setMsg("Wrong information");
      });
  };

  return (
    <div className="flex items-center justify-center bg-amber-400 py-7">
      <div className="bg-gray-500 rounded-2xl p-4">

        {/* Screen par message dikhane ke liye */}
        {msg && (
          <p className="bg-white text-black font-bold p-2 mb-3 text-center rounded">
            {msg}
          </p>
        )}

        <form onSubmit={handleLogin}>
          <div className="flex flex-col gap-3">
            <label className="font-bold text-black">Email</label>
            <input
              type="email"
              className="bg-white text-black p-1"
              placeholder="Write Email here"
              name="email"
              required
            />
          </div>

          <div className="flex flex-col gap-3 mt-2">
            <label className="font-bold text-black">Password</label>
            <input
              type="password"
              className="bg-white text-black p-1"
              placeholder="Write Password here"
              name="password"
              required
            />
          </div>

          <div className="justify-center flex flex-col p-3">
            <button type="submit" className="bg-blue-700 text-white py-1 font-bold">
              Login
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}

export default Login;
