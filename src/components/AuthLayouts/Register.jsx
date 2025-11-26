import React, { useContext, useState } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import { useNavigate } from "react-router";

const Register = () => {
  const { createUser, user, setUser, updateUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleRegistrationForm = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    const name = e.target.name.value;
    const photo_url = e.target.photo_url.value;

    //create user-->

    createUser(email, password)
      .then((result) => {
        const user = result.user;
        updateUser({ displayName: name, photoURL: photo_url })
          .then((result) => {
            setUser({ ...user, displayName: name, photoURL: photo_url });
            console.log(result);
          })
          .catch((err) => {
            console.log(err);
            setUser(user);
          });
        console.log(result);
        navigate("/");
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div>
      <div className="hero bg-base-200 h-[90vh]">
        <div className="flex items-center justify-center ">
          <div className="hero-content flex-col">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl font-semibold">Registration First!</h1>
            </div>
            <div className="card bg-base-100 w-[400px]  shadow-2xl mt-5">
              <div className="card-body">
                <form
                  className=" grid gap-3 "
                  onSubmit={handleRegistrationForm}
                >
                  <label className="label font-semibold text-primary">
                    Name
                  </label>
                  <input
                    type="text"
                    className="input"
                    placeholder="name"
                    name="name"
                  />
                  <label className="label font-semibold text-primary">
                    Photo Url
                  </label>
                  <input
                    type="text"
                    className="input"
                    placeholder="Photo url"
                    name="photo_url"
                  />{" "}
                  <label className="label font-semibold text-primary">
                    Email
                  </label>
                  <input
                    type="email"
                    className="input"
                    placeholder="Email"
                    name="email"
                    required
                  />{" "}
                  <label className="label font-semibold text-primary">
                    Password
                  </label>
                  <input
                    type="password"
                    className="input"
                    placeholder="Password"
                    name="password"
                    required
                  />{" "}
                  <div className="flex gap-2">
                    <input type="checkbox" /> <p>Accept Term & Conditions</p>
                  </div>
                  <button
                    className="btn btn-neutral mt-4 bg-primary border-none text-white"
                    type="submit"
                  >
                    Registration
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
