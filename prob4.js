const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();
const PORT = 3600;

app.post("/login", (req, res) => {
  const { role } = req.body;

  if (role !== "admin" && role !== "client") {
    return res.status(400).json({
      message: "Invalid role. Use admin or client"
    });
  }

  res.cookie("role", role, { httpOnly: true });

  if (role === "admin") {
    return res.json({ message: "Admin LoggedIn" });
  } else {
    return res.json({ message: "Client LoggedIn" });
  }
});


const authMiddleware = (req, res, next) => {
  const role = req.cookies.role;

  if (!role) {
    return res.status(401).json({
      message: "Unauthorized. Please login first"
    });
  }

  req.userRole = role;
  next();
};


app.get("/dashboard", authMiddleware, (req, res) => {
  if (req.userRole === "admin") {
    res.json({ message: "Welcome Admin" });
  } else {
    res.json({ message: "Welcome Client" });
  }
});


app.get("/logout", (req, res) => {
  res.clearCookie("role");
  res.json({ message: "Logged out successfully" });
});


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});