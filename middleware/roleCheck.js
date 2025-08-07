// roleCheck.js

const roleCheck = (allowedRole) => {
  return (req, res, next) => {
    if (req.user.role !== allowedRole) {
      return res.status(403).json({ message: "Access Denied" });
    }
    next(); // agle route ya middleware pe jao
  };
};


module.exports = roleCheck;
