//Estas lineas de codigo son para crear el servidor
import express from "express";
const app = express();
const port = 3000;

// HTTP_Request: se usa el metodo "get" de express para solicitarle al servidor la function "(req, res) => {
//   res.send("Wola, toy vivo");}" en el endpoint "/".

//con el res.send("aca puedo escribir HTML")
app.get("/", (req, res) => {
  console.log(req.rawHeaders);
  res.send("Wola, toy vivo <h1>Wolaaaa. pero ahora con HTML<h1/>");
});

//este es un nuevo endpoint
app.get("/about", (req, res) => {
  res.send("<h1>Este es un nuevo mensaje en un nuevo endpoint</h1>");
});
//este es un nuevo endpoint
app.get("/contact", (req, res) => {
  res.send("<h1>Acá va mi información de contact</h1>");
});

//.listen() es un metodo de express. Pimero va el port y luego la callback function "()=>{...}"
app.listen(port, () => {
  console.log("the server is running at port " + port + " !");
});
