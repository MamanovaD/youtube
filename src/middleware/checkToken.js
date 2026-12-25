import { ForbiddenError } from '../utils/errors.js'
import JWT from 'jsonwebtoken'

export default (req, res, next) => {
    try {
        // Token faqat Authorization headeridan olinadi
        // Format: Authorization: Bearer <token>
        const authHeader = req.headers['authorization']
        let token = null

        if (authHeader && authHeader.startsWith('Bearer ')) {
            token = authHeader.slice(7)
        }

        if (!token) {
            return next(new ForbiddenError(403, 'Token is required. Use Authorization: Bearer <token> header.'))
        }

        const decoded = JWT.verify(token, process.env.JWT_SECRET || '12345')

        if (!req.readFile('users').some(user => user.userId == decoded.userId)) {
            return next(new ForbiddenError(403, 'You are not allowed!'))
        }

        req.userId = decoded.userId

        return next()
    } catch (error) {
        return next(new ForbiddenError(403, error.message))
    }
}