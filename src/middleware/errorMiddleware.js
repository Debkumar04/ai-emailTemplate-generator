const errorMiddleware = (err, req, res, next) => {
  console.error("Application Error:", err.message);

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: statusCode === 500 ? "Internal server error." : err.message,
  });
};

export default errorMiddleware;
