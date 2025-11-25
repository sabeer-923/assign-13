const errorHandler = (error, req, res, next) => {
  const statusCode = error.statusCode || 500;
  const message = error.message || "something went wrong, try again later";

  return res.status(statusCode).json({ message });
};

module.exports = { errorHandler };
