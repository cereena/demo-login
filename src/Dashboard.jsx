import React from "react";
import { Button, Container, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function Dashboard({ setIsLoggedIn }) {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <Container className="d-flex justify-content-center align-items-center vh-100">
      <Card className="p-4 text-center shadow-lg" style={{ width: "25rem" }}>
        <h3>Welcome, {user?.name || "User"}</h3>
        <p className="mt-3">You're logged in successfully.</p>
        <Button variant="danger" onClick={handleLogout}>
          Logout
        </Button>
      </Card>
    </Container>
  );
}
