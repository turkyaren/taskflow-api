const logger = (req, res, next) => {
  const timestamp = new Date().toLocaleString('tr-TR');
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  next(); 
};

module.exports = logger;
