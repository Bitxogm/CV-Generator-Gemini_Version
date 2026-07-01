import { Request, Response } from 'express';
import { JobScraperService } from '../../../infrastructure/services/JobScraperService';
import { BadRequestError } from '../../../domain/errors/AppError';
import { asyncHandler } from '../../utils/asyncHandler';
import { validateSafeUrl } from '../../utils/urlValidator';

const jobScraperService = new JobScraperService();

export const extractJobFromUrl = asyncHandler(async (req: Request, res: Response) => {
  const { url } = req.body;

  if (!url) {
    throw new BadRequestError('URL es requerida');
  }

  try {
    await validateSafeUrl(url);
  } catch (error) {
    throw new BadRequestError(error instanceof Error ? error.message : 'URL inválida');
  }

  if (url.includes('linkedin.com')) {
    throw new BadRequestError('LinkedIn no permite extracción automática. Copia y pega la descripción manualmente.');
  }

  try {
    const jobOffer = await jobScraperService.extractFromUrl(url);
    res.json({ success: true, data: jobOffer });
  } catch (error) {
    throw new BadRequestError(error instanceof Error ? error.message : 'No se pudo extraer la oferta de esa URL');
  }
});

