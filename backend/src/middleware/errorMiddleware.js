export function notFoundHandler(req, res) {
  res.status(404).json({
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

export function errorHandler(err, req, res, _next) {
  const statusCode = err.statusCode || (err.name === 'ValidationError' ? 400 : 500);
  const message =
    err.name === 'ValidationError'
      ? Object.values(err.errors)
          .map((e) => e.message)
          .join(', ')
      : err.message || 'An unexpected sanctuary error occurred.';

  if (process.env.NODE_ENV !== 'production') {
    console.error('[Error]', err);
  }

  res.status(statusCode).json({ message });
}
