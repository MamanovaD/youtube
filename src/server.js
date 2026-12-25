import express from "express"
import fileUpload from 'express-fileupload'
import path from 'path'
import cors from 'cors'
import '../config.js'
import userRouter from './routers/user.js'
import fileRouter from './routers/file.js'
import modelMiddleware from './middleware/module.js'
import { swaggerUi, swaggerSpec } from './swagger.js'
// import tokenMiddleware from './middleware/checkToken.js'

const PORT = process.env.PORT || 4000

const app = express()
app.use(cors())
app.use(modelMiddleware({ databasePath: path.join(process.cwd(), 'src', 'database') }))
app.use(express.static(path.join(process.cwd(), 'src', 'uploads')))

// app.use(/^(?!.*(login|register)).*$/, tokenMiddleware)

app.use(express.json())
app.use(fileUpload())

// Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
    customSiteTitle: 'YouTube Clone API',
    customCss: `
        .swagger-ui .topbar { background-color: #ff0000; }
        .swagger-ui .topbar .link span { display: none; }
        .swagger-ui .topbar::after { content: 'YouTube Clone API'; color: white; font-size: 18px; font-weight: bold; margin-left: 10px; }
    `,
}))

// JSON formatdagi swagger spec
app.get('/api-docs.json', (req, res) => {
    res.setHeader('Content-Type', 'application/json')
    res.send(swaggerSpec)
})

app.use(userRouter)
app.use(fileRouter)

// Global error handler — barcha statuslarni handle qiladi
app.use((error, req, res, next) => {
    const status = error.status || 500
    return res.status(status).json({
        status,
        message: error.message || 'Internal Server Error',
        data: null,
        token: null
    })
})

app.listen(PORT, () => { console.log(`✅ Server is running: http://localhost:${PORT}`) })
app.on('listening', () => { console.log(`📄 Swagger UI:       http://localhost:${PORT}/api-docs`) })