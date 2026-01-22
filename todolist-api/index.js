import express from 'express';
import fs from 'fs';
import bodyParser from 'body-parser';
import cors from "cors";

const app = express();
app.use(bodyParser.json());
app.use(cors({
  origin: "*"
}));

const readData= ()=>{
    try {
        const data = fs.readFileSync("./db.json");
        return JSON.parse(data);
    } catch (error) {
        console.log(error);
    }
};

const writeData = (data) =>{
    try {
        fs.writeFileSync("./db.json",JSON.stringify(data))
    } catch (error) {
        console.log(error);
    }
}

app.get("/task",(req, res)=>{
    const data = readData();
    res.json(data);
});

app.post("/task", (req, res) => {
    const data = readData();
    const body = req.body;

    const newTask = {
        id: data.tareas.length>0?data.tareas[data.tareas.length - 1].id + 1 : 1,
        ...body,
    };

    data.tareas.push(newTask); 
    writeData(data);

    res.json(newTask);
});

app.put("/task/:id",(req,res)=>{
    const data = readData();
    const body = req.body;

    const id = parseInt(req.params.id);
    const taskIndex = data.tareas.findIndex((tarea)=>tarea.id === id);

    data.tareas[taskIndex] = {
        ...data.tareas[taskIndex],
        ...body,
    };
    writeData(data);
    res.json({message: "Tarea actualizada correctamente"})
});

app.delete("/task/:id",(req,res)=>{
    const data = readData();
    const id = parseInt(req.params.id);
    const taskIndex = data.tareas.findIndex((tarea)=>tarea.id === id);

    data.tareas.splice(taskIndex,1);

    writeData(data);

    res.json({message: "Tarea eliminada correctamente"});

});

app.listen(3000, ()=>{
    console.log('Escuchando en el puerto 3000');
});
