import { rateLimit, ipKeyGenerator } from 'express-rate-limit';

const limitPerMin = parseInt(process.env.AI_RATE_LIMIT_PER_MIN || '10', 10);

export const aiRateLimit = rateLimit({
    windowMs: 60 * 1000,
    max: limitPerMin,
    keyGenerator: (req) => req.user?.id || ipKeyGenerator(req),
    handler: (req, res) => {
        res.status(429).json({ success: false, message: `AI rate limit: max ${limitPerMin} requests/minute.` });
    },
    standardHeaders: true,
    legacyHeaders: false,
});
