const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Temporary "fake database" (array)
let users = [
    { id: 1, name: "Jatin", email: "jatin@test.com" },
    { id: 2, name: "Rahul", email: "rahul@test.com" }
];
let nextId = 3;

// ✅ Get all users
app.get("/users", (req, res) => {
    res.json(users);
});

// ✅ Get user by ID    
app.get("/users/:id", (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).send("User not found");
    res.json(user);
});

// ✅ Create user
app.post("/users", (req, res) => {
    const { name, email } = req.body;
    const newUser = { id: nextId++, name, email };
    users.push(newUser);
    res.json({
        message: "User created successfully",
        user: newUser
    });

});

// ✅ Update user
app.put("/users/:id", (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).send("User not found");

    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
     res.json({
        message: "User Updated successfully",
        user: user
    });
});

// ✅ Delete user
app.delete("/users/:id", (req, res) => {
    users = users.filter(u => u.id !== parseInt(req.params.id));
    res.send("User deleted");
});

// Start server
app.listen(5000, () => {
    console.log("🚀 Server running on http://localhost:5000");
});
