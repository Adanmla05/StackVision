'use strict';

const router = require('express').Router();
const { verifyToken } = require('../../middlewares/auth.middleware');
const service = require('./catalogos.service');

router.use(verifyToken);
router.get('/metodos-pago', async (req, res, next) => {
  try { res.json(await service.listarMetodosPago()); } catch (error) { next(error); }
});
router.get('/tipos-documento', async (req, res, next) => {
  try { res.json(await service.listarTiposDocumento()); } catch (error) { next(error); }
});

module.exports = router;
