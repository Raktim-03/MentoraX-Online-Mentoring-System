const roleMiddleware = (...allowedRoles)=>{                 //collects multiple values into array
    return (req, res, next)=>{

        //get the user role 
        const userRole = req.user.role

        if(!allowedRoles.includes(userRole)){
            return res.status(403).json({
                message : "Access Forbidden"
            });
        }

        next();
    }
}

module.exports = roleMiddleware;