import React, { useState } from "react";
import { Container, Form, Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function AuthPage({ setIsLoggedIn }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLogin) {
      const savedUser = JSON.parse(localStorage.getItem("user"));
      if (
        savedUser &&
        savedUser.email === email &&
        savedUser.password === password
      ) {
        alert("Login successful!");
        localStorage.setItem("loggedIn", "true");
        setIsLoggedIn(true);
        navigate("/dashboard");
      } else {
        alert("Invalid email or password.");
      }
    } else {
      const newUser = { name, email, password };
      localStorage.setItem("user", JSON.stringify(newUser));
      alert("Registration successful! Please log in.");
      setIsLogin(true);
      setName("");
      setEmail("");
      setPassword("");
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center vh-100">
      <Card style={{ width: "25rem" }} className="p-4 shadow-lg">
        <h3 className="text-center mb-3">
          {isLogin ? "Login" : "Register"}
        </h3>

        <Form onSubmit={handleSubmit} autoComplete="off">
          {!isLogin && (
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </Form.Group>
          )}

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="new-email"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="new-password"
            />
          </Form.Group>

          <Button type="submit" className="w-100" variant="primary">
            {isLogin ? "Login" : "Register"}
          </Button>
        </Form>

        <Button
          variant="link"
          className="mt-3 text-decoration-none"
          onClick={() => {
            setIsLogin(!isLogin);
            setName("");
            setEmail("");
            setPassword("");
          }}
        >
          {isLogin
            ? "New user? Register here"
            : "Already have an account? Login"}
        </Button>
      </Card>
    </Container>
  );
}
