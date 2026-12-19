import * as repository from '../repositories/usuarios.repository';
import * as refreshRepository from '../repositories/refresh-tokens.repository';
import type { NewUsuario } from '../db/schema/usuarios';
import { HttpError } from '../utils/httpError';
import { hashPassword, verifyPassword } from '../utils/bcrypt';
import { generarAccessToken, verificarAccessToken } from '../utils/jwt';
import * as refreshTokenUtils from '../utils/refreshToken';

export const register = async (usuario: NewUsuario) => {
    // Validar que el correo no esté repetido
    if (!usuario.contra) {
        throw new HttpError(400, 'La contraseña es requerida');
    }

    if (!usuario.correo) {
        throw new HttpError(400, 'El correo es requerido');
    }

    const existingUsuario = await repository.findByEmail(usuario.correo);
    if (existingUsuario) {
        throw new HttpError(400, 'El correo ya está registrado');
    }

    const hashedPassword = await hashPassword(usuario.contra);
    const newUsuario = { ...usuario, contra: hashedPassword };
    const createdUsuario = await repository.create(newUsuario);
    const { contra, ...usuarioSinContra } = createdUsuario;
    return usuarioSinContra;
}

export const login = async (usuario: { correo: string, contra: string, recordar: boolean }) => {
    const existingUsuario = await repository.findByEmail(usuario.correo);
    if (!existingUsuario) {
        throw new HttpError(401, 'Correo o contraseña incorrectos');
    }

    const isMatch = await verifyPassword(usuario.contra, existingUsuario.contra);
    if (!isMatch) {
        throw new HttpError(401, 'Correo o contraseña incorrectos');
    }

    const accessToken = await generarAccessToken({id: existingUsuario.idUsuario, correo: existingUsuario.correo});

    const refreshToken = refreshTokenUtils.generarRefreshToken();
    const hashedRefreshToken = refreshTokenUtils.hashRefreshToken(refreshToken);
    const familiaId = refreshTokenUtils.generarFamiliaId();

    const duracion = usuario.recordar ? 15 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000; // 15 días o 1 día en milisegundos
    const fechaExpiracion = new Date(Date.now() + duracion);

    await refreshRepository.create({
        Usuarios_idUsuario: existingUsuario.idUsuario,
        tokenHash: hashedRefreshToken,
        familiaId: familiaId,
        expiraEn: fechaExpiracion,
        ultimoUsoEn: new Date(),
    });

    const refreshExpiresIn = Math.max(
        0,
        fechaExpiracion.getTime() - Date.now()
    )

    return { accessToken, refreshToken, refreshExpiration: refreshExpiresIn };
}

export const refreshAccessToken = async (refreshToken: string) => {
    const hashedRefreshToken = refreshTokenUtils.hashRefreshToken(refreshToken);
    const existingRefreshToken = await refreshRepository.findByTokenHash(hashedRefreshToken);

    if (!existingRefreshToken) {
        throw new HttpError(401, 'Refresh token inválido');
    }

    if (existingRefreshToken.revocadoEn) {
        await refreshRepository.revokeFamily(existingRefreshToken.familiaId);
        throw new HttpError(401, 'Refresh token revocado por reutilización');
    }

    if (existingRefreshToken.expiraEn.getTime() <= Date.now()) {
        await refreshRepository.revoke(existingRefreshToken.idRefresh_Token);
        throw new HttpError(401, 'Refresh token expirado');
    }

    const usuario = await repository.findById(existingRefreshToken.Usuarios_idUsuario);
    if (!usuario) {
        throw new HttpError(401, 'Usuario no encontrado');
    }

    const newRefreshToken = refreshTokenUtils.generarRefreshToken();
    const hashedNewRefreshToken = refreshTokenUtils.hashRefreshToken(newRefreshToken);
    const rotatedToken = await refreshRepository.rotateRefreshToken(
        existingRefreshToken.idRefresh_Token,
        {
            Usuarios_idUsuario: usuario.idUsuario,
            tokenHash: hashedNewRefreshToken,
            familiaId: existingRefreshToken.familiaId,
            expiraEn: existingRefreshToken.expiraEn,
            ultimoUsoEn: new Date(),
        }
    )

    if (!rotatedToken) {
        await refreshRepository.revokeFamily(existingRefreshToken.familiaId);
        throw new HttpError(401, 'Refresh token revocado por reutilización');
    }

    const refreshExpiresIn = Math.max(
        0,
        rotatedToken.expiraEn.getTime() - Date.now()
    )

    const accessToken = await generarAccessToken({id: usuario.idUsuario, correo: usuario.correo});
    return { accessToken, refreshToken: newRefreshToken, refreshExpiration: refreshExpiresIn };
}

export const logout = async (refreshToken: string) => {
    const hashedRefreshToken = refreshTokenUtils.hashRefreshToken(refreshToken);
    const existingRefreshToken = await refreshRepository.findByTokenHash(hashedRefreshToken);

    if (!existingRefreshToken) {
        throw new HttpError(401, 'Refresh token inválido');
    }

    await refreshRepository.revoke(existingRefreshToken.idRefresh_Token);
}

export const logoutAll = async (refreshToken: string) => {
    const hashedRefreshToken = refreshTokenUtils.hashRefreshToken(refreshToken);
    const existingRefreshToken = await refreshRepository.findByTokenHash(hashedRefreshToken);

    if (!existingRefreshToken) {
        throw new HttpError(401, 'Refresh token inválido');
    }

    await refreshRepository.revokeFamily(existingRefreshToken.familiaId);
}

export const me = async (userId: number) => {
    const usuario = await repository.findById(userId);
    if (!usuario) {
        throw new HttpError(404, 'Usuario no encontrado');
    }
    return usuario;
}

export const changePassword = async (userId: number, oldPassword: string, newPassword: string) => {
    const usuario = await repository.findById(userId);
    if (!usuario) {
        throw new HttpError(404, 'Usuario no encontrado');
    }

    const isMatch = await verifyPassword(oldPassword, usuario.contra);
    if (!isMatch) {
        throw new HttpError(401, 'Contraseña actual incorrecta');
    }

    const hashedNewPassword = await hashPassword(newPassword);
    await repository.update(userId, { contra: hashedNewPassword });
}
