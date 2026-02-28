import express, { NextFunction, Request, Response } from "express";
import { UserModel } from "../3-models/user-model";
import { userService } from "../4-services/user-service";
import { CredentialsModel } from "../3-models/credentials-model";

class UserController {

    public readonly router = express.Router();

    public constructor() {
        this.router.post("/register", this.register);
        this.router.post("/login", this.login);
    }

    public async register(req: Request, res: Response, next: NextFunction) {
        try {
            
            const user = new UserModel(req.body);
            const token = await userService.register(user);
            res.send(token);

        } catch (err: any) { next(err) }
    }

    public async login(req: Request, res: Response, next: NextFunction) {
        try {
            const credentials = new CredentialsModel(req.body);
            const token = await userService.login(credentials);
            res.send(token);

        } catch (err: any) { next(err) }
    }


}

export const userController = new UserController();