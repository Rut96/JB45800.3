import { UserModel } from "../3-models/user-model";
import jwt, { SignOptions } from "jsonwebtoken";
import { appConfig } from "./app-config";
import crypto from "crypto";

class Cyber {

    public hash(plainText: string): string {
        if (!plainText) return null;
        return crypto.createHmac("sha512", appConfig.hashingSalt).update(plainText).digest("hex");
    }

    public getNewToken(user: UserModel): string {

        // Remove password: 
        delete user.password;

        // create payload to save inside the token
        const payload = { user };

        // create options:
        const options: SignOptions = { expiresIn: "3h" };

        // create (access) token
        const token = jwt.sign(payload, appConfig.jwtSecret, options);

        return token;
    }

    public isTokenValid(token: string): boolean {
        try {
            if (!token) return false;
            jwt.verify(token, appConfig.jwtSecret);
            return true;
        } catch (err: any) { return false; }
    }

    public getUserId(token: string): number {
        const payload = jwt.decode(token) as { user: UserModel };
        return payload.user.id;
    }

    public validateAdmin(token: string): boolean {
        // if(!token) return false;
        const payload = jwt.decode(token) as { user: UserModel };
        const user = payload.user;
        return user.roleId === 1;
    }

}

export const cyber = new Cyber();