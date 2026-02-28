const express= require('express');
const body_parser=require('body-parser');
const cors=require('cors');
const app=express();
app.use(body_parser.json());
app.use(cors());
app.get("/",(req,res) => {

}
);
app.post("/",(req,res)=>{
    let name=req.body.name;
    let email=req.body.email;
    console.log(name,email)
}
);
app.listen(3000,(req,res) =>{
console.log("server running on 3000 port")
}
);
