export const getApiUrl = (req) => {
    if (process.env.RENDER_EXTERNAL_URL) {
        return process.env.RENDER_EXTERNAL_URL.endsWith('/')
            ? process.env.RENDER_EXTERNAL_URL
            : process.env.RENDER_EXTERNAL_URL + '/'
    }
    if (req && req.get && req.get('host')) {
        const host = req.get('host')
        const protocol = req.headers['x-forwarded-proto'] || req.protocol || 'http'
        return `${protocol}://${host}/`
    }
    return process.env.API_URL || 'http://localhost:4000/'
}
