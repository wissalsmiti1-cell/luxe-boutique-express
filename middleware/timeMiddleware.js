const timeMiddleware = (req, res, next) => {
  const date = new Date();

  const day = date.getDay();
  const hour = date.getHours();

  const isWorkingDay = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 7&& hour < 17;

  if (isWorkingDay && isWorkingHour) {
    next();
  } else {
    res.render("closed");
  }
};

module.exports = timeMiddleware;