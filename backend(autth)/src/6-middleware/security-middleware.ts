import { NextFunction, Request, Response } from "express";
import { BadRequestError, ForbiddenError, UnauthorizedError } from "../3-models/error-models";
import { cyber } from "../2-utils/cyber";

class SecurityMiddleware {

    public validateToken(req: Request, res: Response, next: NextFunction): void {
        const header = req.headers.authorization;

        // const token = header.split("Bearer ")[1]; // bad practice
        const token = header?.substring(7);

        if(!cyber.isTokenValid(token)) {
            next(new UnauthorizedError("You are not logged in"));
            return;
        }
        
        next();
    }
    public validateAdmin(req: Request, res: Response, next: NextFunction): void {
        const header = req.headers.authorization;

        // const token = header.split("Bearer ")[1]; // bad practice
        const token = header?.substring(7);

        if(!cyber.validateAdmin(token)) {
            next(new ForbiddenError("You are not authorized"));
            return;
        }
        
        next();
    }


    public preventXssAttack(req: Request, res: Response, next: NextFunction): void {

        for (const prop in req.body) {
            const value = req.body[prop]
            if (typeof value === "string" && value.includes("<script")) {
                // const err = new Error("Illegal value... ");
                // (err as any).status = StatusCode.BadRequest;
                // next(err); //go to catch-middleware
                next(new BadRequestError("Illegal value"))
                return;
            }
        }
        next(); // all is good, go to next middleware or controller
    }


}

export const securityMiddleware = new SecurityMiddleware();