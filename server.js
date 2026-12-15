import express from "express";
import sum from "./sum.js";

const app = express();
const PORT = 8;


app.listen(PORT, ()=>{
  console.log(`server is listening on portt ${PORT}`);
});


app.get("/about",(req,res) =>{
  res.send("<h1>Ankit !!!!!!!!!!! </h1>");
})
console.log("a1");

app.get("/home", async (req, res) =>{
  res.json({
    msg:"I am root"
  });
})
console.log("a2");

app.get("/",(req,res) =>{
  res.send("<h1>Ankit !!!!!!!!!!! </h1>");
})





app.get("/fuc", async(req, res) =>{
  res.send("hello this my folder");
})

console.log("a3");


app.get("/getsum/:a/:b", async(req, res) =>{
  const {a, b} = req.params;

  res.json({
    ans: sum(parseInt(a), parseInt(b))
  });
})