import { Router } from "express";
import controller from '../controllers/file.js'
import validation from "../middleware/validation.js";
import checkToken from "../middleware/checkToken.js";
const router = Router()

/**
 * @swagger
 * /files:
 *   post:
 *     summary: Yangi video yuklash 🔒
 *     description: |
 *       **Token kerak** — `Authorization` headerida yuboriladi:
 *       ```
 *       Authorization: Bearer <token>
 *       ```
 *     tags: [Files]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - videoInput
 *               - file
 *             properties:
 *               videoInput:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 100
 *                 example: MyFirstVideo
 *                 description: Video nomi
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: Video fayl
 *     responses:
 *       200:
 *         description: Video muvaffaqiyatli yuklandi
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: The file uploaded successfully!
 *                 data:
 *                   $ref: '#/components/schemas/File'
 *       400:
 *         description: Validation xatosi yoki fayl yuklanmagan
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       403:
 *         description: Token yo'q yoki noto'g'ri
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post('/files', checkToken, validation, controller.POST)

/**
 * @swagger
 * /files:
 *   get:
 *     summary: Barcha videolar ro'yxati (public)
 *     tags: [Files]
 *     responses:
 *       200:
 *         description: Videolar ro'yxati muvaffaqiyatli qaytarildi
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: Files fetched successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/File'
 *       500:
 *         description: Server xatosi
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/files', controller.GET)

/**
 * @swagger
 * /files/my:
 *   get:
 *     summary: Mening videolarim 🔒
 *     description: |
 *       Faqat o'zingiz yuklagan videolarni ko'rish uchun.
 *       Token `Authorization` headerida **Bearer** formatida yuborilishi kerak:
 *       ```
 *       Authorization: Bearer <token>
 *       ```
 *     tags: [Files]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: O'z videolarim muvaffaqiyatli qaytarildi
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: My files fetched successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/File'
 *       403:
 *         description: Token yo'q yoki noto'g'ri
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/files/my', checkToken, controller.GET_MY)

/**
 * @swagger
 * /files:
 *   put:
 *     summary: Video sarlavhasini yangilash 🔒
 *     description: Faqat o'zingizga tegishli videoni yangilay olasiz.
 *     tags: [Files]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - fileId
 *               - value
 *             properties:
 *               fileId:
 *                 type: integer
 *                 example: 1
 *                 description: Yangilanayotgan video ID si
 *               value:
 *                 type: string
 *                 example: UpdatedTitle
 *                 description: Yangi video sarlavhasi
 *     responses:
 *       200:
 *         description: Video muvaffaqiyatli yangilandi
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: File updated successfully
 *                 data:
 *                   $ref: '#/components/schemas/File'
 *       403:
 *         description: Token yo'q yoki boshqaning faylini o'zgartirmoqchi
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Video topilmadi
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.put('/files', checkToken, controller.PUT)

/**
 * @swagger
 * /files:
 *   delete:
 *     summary: Videoni o'chirish 🔒
 *     description: Faqat o'zingizga tegishli videoni o'chira olasiz.
 *     tags: [Files]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - fileId
 *             properties:
 *               fileId:
 *                 type: integer
 *                 example: 1
 *                 description: O'chiriladigan video ID si
 *     responses:
 *       200:
 *         description: Video muvaffaqiyatli o'chirildi
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: File deleted successfully
 *                 data:
 *                   type: object
 *                   nullable: true
 *       403:
 *         description: Token yo'q yoki boshqaning faylini o'chirmoqchi
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Video topilmadi
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.delete('/files', checkToken, controller.DELETE)

/**
 * @swagger
 * /download/{fileName}:
 *   get:
 *     summary: Faylni yuklab olish (public)
 *     tags: [Files]
 *     parameters:
 *       - in: path
 *         name: fileName
 *         required: true
 *         schema:
 *           type: string
 *         description: Yuklab olinadigan fayl nomi
 *         example: "1695000000000video.mp4"
 *     responses:
 *       200:
 *         description: Fayl muvaffaqiyatli yuklab olindi
 *         content:
 *           application/octet-stream:
 *             schema:
 *               type: string
 *               format: binary
 *       404:
 *         description: Fayl topilmadi
 *       500:
 *         description: Server xatosi
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/download/:fileName', controller.DOWNLOAD)

export default router