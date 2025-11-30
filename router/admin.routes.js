const {Router} = require("express")
const superAdmin = require("../middleware/superadmin")
const { roleUpgrade, getAllUser } = require("../controller/admin.controller")

const adminRouter = Router()

adminRouter.put("/role_upgrade", superAdmin, roleUpgrade)
adminRouter.get("/get_all_user", superAdmin, getAllUser)

module.exports = adminRouter