import { Request, Response, NextFunction } from 'express';
import { sendError } from '../utils/response';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction): void => {
    console.error(`[${res.locals.requestId || 'ERROR'}]`, err.message || err);

    if (err.code === 'ER_DUP_ENTRY') {
        sendError(res, 'Data sudah terdaftar!', 409);
        return;
    }

    if (err.code === 'ECONNREFUSED' || err.code === 'PROTOCOL_CONNECTION_LOST') {
        sendError(res, 'Koneksi database terputus.', 500);
        return;
    }

    const status = err.statusCode || err.status || 500;
    const message = err.message || 'Terjadi kesalahan pada server.';
    sendError(res, message, status);
};
