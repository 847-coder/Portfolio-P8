import AdminRepository from "../../domain/repositories/AdminRepository.js";
import Admin from "../../domain/entities/Admin.js";
import AdminModel from "../models/AdminModel.js";

class MongoAdminRepository extends AdminRepository {
    async findByEmail(email) {
        const admin = await AdminModel.findOne({ email });

        if (!admin) {
            return null;
        }

        return new Admin(
            admin._id.toString(),
            admin.email,
            admin.password
        );
    }
}

export default MongoAdminRepository;