import { Router } from 'express';
import { register, login, logout, refresh, logoutAll, me, changePassword } from '../controllers/usuarios.controllers';
import { verificarAutenticacion } from '../middlewares/auth.middleware'; 
// auth

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/refresh', refresh);

// protegidas
router.post('/logout', verificarAutenticacion, logout);
router.post('/logout-all', verificarAutenticacion,logoutAll);

router.put('/changePassword', verificarAutenticacion, changePassword)

export default router;