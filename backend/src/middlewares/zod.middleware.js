export const zodMiddleware = (schema) => (req, res, next) => {
    try {
        const parsed = schema.parse({ body: req.body, query: req.query, params: req.params });
        req.body = parsed.body;
        req.query = parsed.query;
        req.params = parsed.params;
        next();
    } catch (err) {
        return res.status(400).json({ message: err.errors ? err.errors.map(e => e.message).join(", ") : err.message });
    }
};
