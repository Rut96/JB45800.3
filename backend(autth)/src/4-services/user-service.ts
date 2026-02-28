import { OkPacketParams } from "mysql2";
import { dal } from "../2-utils/dal";
import { UnauthorizedError } from "../3-models/error-models";
import { UserModel } from "../3-models/user-model";
import { CredentialsModel } from "../3-models/credentials-model";
import { cyber } from "../2-utils/cyber";

class UserService {

    public async register(user: UserModel): Promise<string> {
        // validation 
        user.validateRegister();

        user.roleId = 2;
        user.password = cyber.hash(user.password);

        const sql = "insert into users(firstName, lastName, email, password, roleId) values(?, ?, ?, ?, ?)"
        const values = [user.firstName, user.lastName, user.email, user.password, user.roleId]

        const successParams: OkPacketParams = await dal.execute(sql, values) as OkPacketParams;

        user.id = successParams.insertId; // insert new id back to given user:

        const token = cyber.getNewToken(user); // generate token

        return token;
    }

    public async login(credentials: CredentialsModel): Promise<string> {

        // validation
        credentials.validateLogin();

        credentials.password = cyber.hash(credentials.password);

        const sql = "SELECT * FROM users WHERE email = ? AND password = ?";

        const values = [credentials.email, credentials.password];

        const users = await dal.execute(sql, values) as UserModel[];

        const user = users[0];

        if (!user) throw new UnauthorizedError(`Incorrect email or password`);

        const token = cyber.getNewToken(user);

        return token;
    }



}

export const userService = new UserService();