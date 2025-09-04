const app = require("express")();
const workerpool = require("workerpool")
const pool = workerpool.pool("./worker.js")

app.get("/light", (req, res) => {
    res.send("Resloved light request, easy peasy!")
})
app.get("/heavy", (req, res) => {
    console.log("first....",pool.stats() )
    pool.exec("complexCalc", [], {
        onTerminateWorker: (worker_terminated)=>{ console.log("worker_terminated", worker_terminated) },
        on: (message) => console.log(message)
    }).then(result => {
        console.log("second....",pool.stats() )
        res.send(`Resolved heavy request. ${result} iterations completed!`)
    }).catch(err => {
        console.log(err);
        res.send(`Error`)
    }).then(() => {
        console.log("third....",pool.stats() )
        pool.terminate()
        console.log("44444....",pool.stats() )
    });

});
app.listen(3000, () => console.log("Listening to port 3000"))
