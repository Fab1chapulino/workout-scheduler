const express = require('express')
const pgp = require('pg-promise')(/* options */)
const { user } = require('./src/routers');

const db = pgp('postgres://postgres:N0h3r0S54321@localhost:5432/workout_tracker') //Connecto to database

const app = express()
const port = 3000

app.use("/user", user);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})