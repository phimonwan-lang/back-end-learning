const express = require('express');
const app = express();
const port = 3000;
app.use(express.json());

let departments = [
    { id: 1, name: "IT"},
    { id: 2, name: "DBT" },
]

app.get('/', (req, res) => {
    res.send('<h1>Mis.Phimonwan Ngamkampuwiwat</h1>');
});

app.get("/departments", (req, res) => {
    res.send(departments);
}); 

app.post("/departments", (req, res) => {
    let newDepartment = {
        id: departments.length + 1,
        name: req.body.name
    };
    departments.push(newDepartment);
    res.send(departments);
});

app.put("/departments/:id", (req, res) => {
    let id = req.params.id;
    let findD = departments.findIndex((e) => e.id == id);
    if (findD == -1) res.send("ไม่พบข้อมูล")
    departments[findD].name = req.body.name;
    res.send(departments);
});

app.delete("/departments/:id", (req, res) => {
    let id = req.params.id;
    let findD = departments.findIndex((e) => e.id == id);
    if (findD == -1) res.send("ไม่พบข้อมูล")
    let deleteD = departments.splice(findD,1);
    res.send(departments);
});

app.listen(port, () => {
    console.log("Server Starting on port", port);
});