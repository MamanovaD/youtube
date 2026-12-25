import swaggerJsdoc from 'swagger-jsdoc'
import swaggerUi from 'swagger-ui-express'

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'YouTube Clone API',
      version: '1.0.0',
      description: `
## YouTube Clone Backend API

Bu API YouTube clone loyihasining backend qismi uchun mo'ljallangan.

### Autentifikatsiya
\`/register\` yoki \`/login\` orqali olingan **token**ni so'rovlar body'siga qo'shing.

### Asosiy xususiyatlar
- Foydalanuvchi ro'yxatdan o'tish va tizimga kirish
- Video yuklash va boshqarish
- JWT asosidagi autentifikatsiya
      `,
      contact: {
        name: 'YouTube Clone',
      },
    },
    servers: [
      {
        url: '/',
        description: 'Current host (Avtomatik - Render yoki Localhost)',
      },
      {
        url: 'https://youtube-backend-4-n5uz.onrender.com',
        description: 'Render Production server',
      },
      {
        url: 'http://localhost:4000',
        description: 'Local development server',
      },
    ],
    tags: [
      {
        name: 'Auth',
        description: 'Foydalanuvchi autentifikatsiyasi',
      },
      {
        name: 'Users',
        description: 'Foydalanuvchilar bilan ishlash',
      },
      {
        name: 'Files',
        description: 'Video fayllar bilan ishlash',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Login yoki register\'dan olingan JWT tokenni kiriting',
        },
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            userId: { type: 'integer', example: 1 },
            username: { type: 'string', example: 'johndoe' },
            profileImg: {
              type: 'string',
              example: 'http://localhost:4000/1234567890avatar.jpg',
            },
          },
        },
        File: {
          type: 'object',
          properties: {
            fileId: { type: 'integer', example: 1 },
            videoInput: { type: 'string', example: 'MyFirstVideo' },
            viewFile: {
              type: 'string',
              example: 'http://localhost:4000/1234567890video.mp4',
            },
            time: { type: 'string', example: '10:35' },
            data: { type: 'string', example: '9/22/2026' },
            downloadLink: {
              type: 'string',
              example: 'http://localhost:4000/download/1234567890video.mp4',
            },
            size: { type: 'integer', description: 'MB', example: 24 },
            user: { $ref: '#/components/schemas/User' },
          },
        },
        SuccessResponse: {
          type: 'object',
          properties: {
            status: { type: 'integer', example: 200 },
            message: { type: 'string', example: 'Success' },
            token: { type: 'string', nullable: true },
            data: { type: 'object', nullable: true },
          },
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            status: { type: 'integer', example: 400 },
            message: { type: 'string', example: 'Error message' },
            data: { type: 'object', nullable: true },
            token: { type: 'string', nullable: true },
          },
        },
      },
    },
  },
  apis: ['./src/routers/*.js'],
}

const swaggerSpec = swaggerJsdoc(options)

export { swaggerUi, swaggerSpec }
