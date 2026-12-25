import { InternalServerError, ForbiddenError } from "../utils/errors.js"
import JWT from 'jsonwebtoken'
import path from 'path'
import { getApiUrl } from '../utils/api.js'

// POST /files — Video yuklash (private, token kerak)
const POST = (req, res, next) => {
    try {
        const { videoInput } = req.body
        // req.userId checkToken middleware tomonidan set qilinadi
        const authUserId = req.userId

        if (!req.files || !req.files.file) {
            return next(new ForbiddenError(400, 'Video file is required'))
        }
        const { file } = req.files

        let files = req.readFile('files')

        const viewFile = Date.now() + file.name.replace(/\s/g, "")
        const newDate = new Date()
        let newFile = {
            fileId: files.length ? files.at(-1).fileId + 1 : 1,
            userId: authUserId,           // token'dan olingan userId ishlatiladi
            videoInput,
            viewFile: getApiUrl(req) + viewFile,
            data: newDate.toLocaleDateString(),
            downloadLink: viewFile,
            size: Math.floor(+file.size / 1000000)
        }
        files.push(newFile)
        req.writeFile('files', files)
        file.mv(path.join(process.cwd(), 'src', 'uploads', viewFile))

        return res.status(200).json({
            status: 200,
            message: 'The file uploaded successfully!',
            data: newFile
        })
    } catch (error) {
        return next(new InternalServerError(500, error.message))
    }
}

// GET /files — Barcha videolar (public)
const GET = (req, res, next) => {
    try {
        let files = req.readFile('files')
        let users = req.readFile('users')
        const baseUrl = getApiUrl(req)
        let result = files.map(file => {
            const user = users.find(u => u.userId == +file.userId)
            const safeUser = user ? (({ password, ...rest }) => rest)(user) : null
            return {
                ...file,
                user: safeUser,
                viewLinkFile: file.viewFile,
                downloadLink: baseUrl + 'download/' + file.downloadLink,
                userId: undefined
            }
        })
        return res.status(200).json({
            status: 200,
            message: 'Files fetched successfully',
            data: result
        })
    } catch (error) {
        return next(new InternalServerError(500, error.message))
    }
}

// GET /files/my — Faqat o'z videolarim (private, token kerak)
const GET_MY = (req, res, next) => {
    try {
        const authUserId = req.userId
        let files = req.readFile('files')
        let users = req.readFile('users')
        const baseUrl = getApiUrl(req)

        let myFiles = files
            .filter(file => +file.userId === +authUserId)
            .map(file => {
                const user = users.find(u => u.userId == +file.userId)
                const safeUser = user ? (({ password, ...rest }) => rest)(user) : null
                return {
                    ...file,
                    user: safeUser,
                    viewLinkFile: file.viewFile,
                    downloadLink: baseUrl + 'download/' + file.downloadLink,
                    userId: undefined
                }
            })

        return res.status(200).json({
            status: 200,
            message: 'My files fetched successfully',
            data: myFiles
        })
    } catch (error) {
        return next(new InternalServerError(500, error.message))
    }
}

// GET /download/:fileName — Faylni yuklab olish (public)
const DOWNLOAD = (req, res, next) => {
    try {
        res.download(path.join(process.cwd(), 'src', 'uploads', req.params.fileName))
    } catch (error) {
        return next(new InternalServerError(500, error.message))
    }
}

// PUT /files — Video sarlavhasini yangilash (private, faqat o'z videosi)
const PUT = (req, res, next) => {
    try {
        const authUserId = req.userId
        const { value, fileId } = req.body

        if (!fileId || !value) {
            return res.status(400).json({ status: 400, message: 'fileId and value are required', data: null })
        }

        let files = req.readFile('files')
        let file = files.find(el => el.fileId == fileId)

        if (!file) {
            return res.status(404).json({ status: 404, message: 'File not found', data: null })
        }

        // Faqat o'z faylini yangilay oladi
        if (+file.userId !== +authUserId) {
            return next(new ForbiddenError(403, 'You can only update your own files'))
        }

        file.videoInput = value
        req.writeFile('files', files)
        return res.status(200).json({ status: 200, message: 'File updated successfully', data: file })
    } catch (error) {
        return next(new InternalServerError(500, error.message))
    }
}

// DELETE /files — Videoni o'chirish (private, faqat o'z videosi)
const DELETE = (req, res, next) => {
    try {
        const authUserId = req.userId
        const { fileId } = req.body

        if (!fileId) {
            return res.status(400).json({ status: 400, message: 'fileId is required', data: null })
        }

        let files = req.readFile('files')
        let file = files.find(el => el.fileId == fileId)

        if (!file) {
            return res.status(404).json({ status: 404, message: 'File not found', data: null })
        }

        // Faqat o'z faylini o'chira oladi
        if (+file.userId !== +authUserId) {
            return next(new ForbiddenError(403, 'You can only delete your own files'))
        }

        let filtered = files.filter(el => el.fileId != fileId)
        req.writeFile('files', filtered)
        return res.status(200).json({ status: 200, message: 'File deleted successfully', data: null })
    } catch (error) {
        return next(new InternalServerError(500, error.message))
    }
}

export default {
    POST,
    GET,
    GET_MY,
    DOWNLOAD,
    PUT,
    DELETE
}