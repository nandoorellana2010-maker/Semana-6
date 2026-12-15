const express = require('express')
const Producto = require('./Modelos/Producto')
const sequelize = require('./db/connection')

const app = express()

app.use(express.json())
app.get('/producto', async (req, resp) => {
    try {

        const producto = await Producto.findAll();

        if (producto.length > 0) {
            resp.status(200).json(producto)
        }
        else {
            resp.status(402).json({ 'mensaje': 'Sin productos para mostrar' })
        }


    } catch (error) {
        resp.status(500).json(error)
    }
})

app.get('/producto/:id', async (req, resp) => {
    try {
        const producto = await Producto.findByPk(req.params.id)

        if (producto) {
            resp.status(200).json(producto)
        }
        else {
            resp.status(404).json({ mensaje: 'Producto no encontrado' })
        }
    } catch (error) {
        resp.status(500).json({ mensaje: 'Error al consultar el producto', error })
    }
})

app.post('/producto', async (req, resp) => {
    try {

        const producto = await Producto.create(req.body)
        resp.status(200).json(producto)

    } catch (error) {
        resp.status(500).json(error)
    }
})

app.put('/producto/:id', async (req, resp) => {

    try {

        const [updated] = await Producto.update(req.body, {
            where: { id: req.params.id }
        })

        if (updated) {
            resp.status(200).json({ mensaje: 'Producto actualziado' })
        }
        else {
            resp.status(400).json({ mensaje: 'Producto no se actualizo' })
        }

    } catch (error) {
        resp.status(500).json(error)
    }
})


app.delete('/producto/:id', async (req, resp) => {
    try {
        const deleted = await Producto.destroy({
            where: { id: req.params.id }
        })

        if (deleted) {
            resp.status(200).json({ mensaje: 'Producto eliminado' })
        }
        else {
            resp.status(400).json({ mensaje: 'Producto no se elimno' })
        }

    } catch (error) {
        resp.status(500).json(error)
    }
})

sequelize.sync()
    .then(() => {
        app.listen(5000, () => {
            console.log('Aplicacion ejecutando')
        })
    })
    .catch(error => {
        console.error('Error al sincronizar la base de datos:', error)
    })