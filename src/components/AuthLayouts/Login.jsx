import React, { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../contexts/AuthContext";

const Login = () => {
  const [error, setError] = useState("");
  const { loginUser } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    //login user-->

    loginUser(email, password)
      .then((result) => {
        console.log(result);
        navigate(`${location.state ? location.state : "/"}`);
      })
      .catch((err) => {
        console.log(err);
        setError("Invalid Email or Password");
      });
  };

  return (
    <div className="flex items-center justify-center h-[90vh]">
      <div className="hero bg-base-200">
        <div className="hero-content flex-col">
          <div className="text-center lg:text-left">
            <h1 className="text-5xl font-semibold">Login now!</h1>
          </div>
          <div className="card bg-base-100 w-[400px]  shrink-0 shadow-2xl mt-5">
            <div className="card-body">
              <form className="grid gap-3" onSubmit={handleLogin}>
                <label className="label font-semibold text-primary">
                  Email
                </label>
                <input
                  type="email"
                  className="input"
                  placeholder="Email"
                  name="email"
                />
                <label className="label font-semibold text-primary">
                  Password
                </label>
                <input
                  type="password"
                  className="input"
                  placeholder="Password"
                  name="password"
                />
                <div>
                  <a className="link link-hover font-semibold text-primary">
                    Forgot password?
                  </a>
                </div>
                <button
                  className="btn btn-neutral mt-4 bg-primary border-none text-white"
                  type="submit"
                >
                  Login
                </button>

                {error && <p className="text-red-700 font-semibold">{error}</p>}
                <p className="font-semibold text-sm">
                  Don’t Have An Account ?{" "}
                  <Link to={"/auth/register"}>
                    {" "}
                    <span className="text-secondary ">Register</span>
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
