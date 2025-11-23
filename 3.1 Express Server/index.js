//Estas lineas de codigo son para crear el servidor
import express from "express";
const app = express();
const port = 3000;

//.listen() es un metodo de express. Pimero va el port y luego la callback function "()=>{...}"
app.listen(port, () => {
  console.log("the server is running at port " + port + " !");
});
