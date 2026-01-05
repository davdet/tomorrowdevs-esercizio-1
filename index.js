const express = require('express')
const { v4: uuidv4 } = require('uuid')
const cors = require('cors')

const app = express()
app.use(express.json())
app.use(cors({
    origin: 'http://localhost:8080'
}))

app.listen(3000)

const tasks = [{
    id: uuidv4(),
    title: 'First task',
    completed: true,
    createdAt: new Date().toLocaleString()
},
{
    id: uuidv4(),
    title: 'Second task',
    completed: false,
    createdAt: new Date().toLocaleString()
},
{
    id: uuidv4(),
    title: 'Third task',
    completed: false,
    createdAt: new Date().toLocaleString()
}]

const checkInput = (input) => {
    if (input.title !== undefined && input.completed !== undefined) {
        return true
    } else {
        return false
    }
}

const filterTasksByStatus = (status) => {
    if (status === 'true') {
        return tasks.filter(e => e.completed === true)
    }
    if (status === 'false') {
        return tasks.filter(e => e.completed === false)
    }
}

app.get('/tasks', (req, res) => {
    const status = req.query.completed

    if (!status) {
        return res.status(200).json(tasks)
    }
    if (status === 'true' || status === 'false') {
        return res.status(200).json(filterTasksByStatus(status))
    }
    if (!filterTasksByStatus(status)) {
        return res.status(404).send('Not found')
    }
})

app.get('/tasks/:id', (req, res) => {
    const taskId = req.params.id

    const task = tasks.find(e => e.id === taskId)
    if (task) {
        return res.status(200).json(task)
    } else {
        return res.status(404).end()
    }
})

app.post('/tasks', (req, res) => {
    if (checkInput(req.body)) {
        const newTask = {
            id: uuidv4(),
            title: req.body.title,
            completed: req.body.completed,
            createdAt: new Date().toLocaleString()
        }
        tasks.push(newTask)
        return res.status(201).json(newTask)
    } else {
        return res.status(400).send('Invalid input')
    }
})

app.put('/tasks/:id', (req, res) => {
    const taskId = req.params.id

    if (checkInput(req.body)) {
        const updatedTask = tasks.find((e) => {
            if (e.id === taskId) {
                e.title = req.body.title
                e.completed = req.body.completed
                return e
            }
        })

        return res.status(201).json(updatedTask)
    } else {
        return res.status(400).send('Invalid input')
    }
})

app.delete('/tasks/:id', (req, res) => {
    const taskId = req.params.id

    const removedTask = tasks.filter((e, i, arr) => {
        if (e.id === taskId) {
            arr.splice(i, 1)
            return true
        }
        return false
    })

    if (removedTask.length > 0) {
        return res.status(200).json(removedTask[0])
    } else {
        return res.status(404).send('Not found')
    }
}) 