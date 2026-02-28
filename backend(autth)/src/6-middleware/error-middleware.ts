import { NextFunction, Request, Response } from "express";
import { StatusCode } from "../3-models/enums";
import { NotFoundError } from "../3-models/error-models";
import { appConfig } from "../2-utils/app-config";

class ErrorMiddleware {

    public catchAll(err: any, req: Request, res: Response, next: NextFunction): void {

        // display error
        console.log(err);

        //extract status code (if no status, it means server crash): 
        const status = err.status || StatusCode.InternalServerError;

        const isCrash = status >= 500 && status <= 599;

        // extract msg:
        const message = isCrash && appConfig.isProduction? "Some error, please try again" : err.message;

        // send error back to client
        res.status(status).send(message);
    }

    public routeNotFound(req: Request, res: Response, next: NextFunction): void {
      next(new NotFoundError(`Route ${req.originalUrl} not found`));
    }
}

export const errorMiddleware = new ErrorMiddleware();