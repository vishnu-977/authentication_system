import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import "./Registration.css";

export default function Signup() {
  const [userDetails, setUserDetails] = useState({
    name: "",
    email: "",
    password: "",
  });

  function updateFieldData(fieldName, newValue) {
    setUserDetails((prevDetails) => ({
      ...prevDetails,
      [fieldName]: newValue,
    }));
  }

  function submitUserDetails(e) {
    e.preventDefault(); // stops page reload
    console.log("User Details:", userDetails);
  }

  return (
    <div className="d-flex" style={{ height: "100vh" }}>
      <div
        className="signup-left-half w-50"
        style={{ maxHeight: "100%", overflow: "hidden" }}
      >
        <img
          src="/authentication_img.jpg"
          alt="authentication cover"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      <div className="signup-right-half w-50 border border-1 border-danger d-flex align-items-center justify-content-center">
        <div className="w-75">
          <h1>Sign up</h1>

          <Form onSubmit={submitUserDetails}>
            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                placeholder="Enter your name"
                className="form-field"
                value={userDetails.name}
                onChange={(e) => updateFieldData("name", e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                type="email"
                placeholder="Enter email"
                className="form-field"
                value={userDetails.email}
                onChange={(e) => updateFieldData("email", e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                type="password"
                placeholder="Password"
                className="form-field"
                value={userDetails.password}
                onChange={(e) => updateFieldData("password", e.target.value)}
              />
            </Form.Group>

            <Button variant="primary" type="submit" className="w-100">
              Sign up
            </Button>
          </Form>

          <p className="mt-3">
            Already Registered?{" "}
            <a href="#">
              <span style={{ textDecoration: "underline" }}>Sign in</span>
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
