import { Request, Response, NextFunction } from 'express';
import * as service from '../services/usuarios.service';
import { refreshCookieOptions, limpiarRefreshCookieOptions } from '../utils/cookies';
import { AuthRequest } from '../middlewares/auth.middleware';

export const register = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const usuario = await service.register(req.body);
        res.status(201).json(usuario);
    } catch (error) {
        next(error);
    }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await service.login(req.body);
        res.cookie('refreshToken', result.refreshToken, {
            ...refreshCookieOptions,
            maxAge: result.refreshExpiration,
        });
        res.status(200).json({ accessToken: result.accessToken });
    } catch (error) {
        next(error);
    }
};

export const refresh = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const token = req.cookies?.refreshToken;
        if (!token) {
            return res.status(401).json({ error: 'Refresh token requerido' });
        }
        const result = await service.refreshAccessToken(token);
        res.cookie('refreshToken', result.refreshToken, {
            ...refreshCookieOptions,
            maxAge: result.refreshExpiration,
        });
        res.status(200).json({ accessToken: result.accessToken });
    } catch (error) {
        next(error);
    }
};


export const logout = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const token = req.cookies?.refreshToken;
        if (token) {
            await service.logout(token);
        }

        res.clearCookie('refreshToken', limpiarRefreshCookieOptions);
        res.status(200).json({ message: 'Sesión cerrada correctamente' });
    } catch (error) {
        next(error);
    }
}

export const logoutAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const token = req.cookies?.refreshToken;
        if (token) {
            await service.logoutAll(token);
        }

        res.clearCookie('refreshToken', limpiarRefreshCookieOptions);
        res.status(200).json({ message: 'Sesión cerrada en todos los dispositivos correctamente' });
    } catch (error) {
        next(error);
    }
};

export const me = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const usuario = await service.me(req.usuario!.id);
        res.status(200).json(usuario);
    } catch (error) {
        next(error);
    }
};

export const changePassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { userId, oldPassword, newPassword } = req.body;
        const token = req.cookies?.refreshToken;
        await service.changePassword(userId, oldPassword, newPassword);
        await service.logoutAll(token);
        res.status(200).json({ message: 'Contraseña cambiada correctamente' });
    } catch (error) {
        next(error);
    }
};