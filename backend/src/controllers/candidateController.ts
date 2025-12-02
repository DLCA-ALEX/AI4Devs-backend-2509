import { Request, Response } from 'express';
import { prisma } from '../prisma/client';

export const updateCandidateStage = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { stage } = req.body;

        const updatedCandidate = await prisma.application.update({
            where: { id: Number(id) },
            data: { currentInterviewStep: stage },
        });

        res.json(updatedCandidate);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update candidate stage.' });
    }
};
