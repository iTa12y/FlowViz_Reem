import cors from 'cors'

// Allow all origins and all methods/headers for CORS
const corsMiddleware = cors({
    origin: '*',
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Session-ID", "X-Requested-With"],
    exposedHeaders: ["X-Request-ID"],
    credentials: true,
    optionsSuccessStatus: 204,
    preflightContinue: false,
    maxAge: 86400
})

export function applyCors() {
    return corsMiddleware
}