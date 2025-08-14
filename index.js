const express = require("express");
const users = require("./MOCK_DATA.json");
const app = express();
const fs = require("fs")
const PORT = 5000;
///middleware
app.use(express.urlencoded({ extended: false }));

//routes
app.get("/", (req, res) => {
  res.send("Hello World");
});
app.get("/users", (req, res) => {
  const html = ` 
 <ul>
 ${users.map((users) => `<li>${users.first_name}</li>`).join("")}</ul>`;
  res.send(html);
});
app.get("/api/users/", (req, res) => {
  return res.json(users || { error: "User not found" });
});
app
  .route("/api/users/:id")
  .get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);
    return res.json(user);
  })

  .patch((req, res) => {
    //edit user
  })
  .delete((req, res) => {
    //delete user
    res.json({ status: "pending" });
  });
app.post("/api/users/", (req, res) => {
  const body = req.body;
 users.push({...body, id: users.length + 1});
  fs.writeFile("MOCK_DATA.json", JSON.stringify(users), (err) => {
   return res.json({ status: "pending" });
    
  });
  
});

app.listen(PORT, () => {
  console.log("Server is running on port 5000");
});
