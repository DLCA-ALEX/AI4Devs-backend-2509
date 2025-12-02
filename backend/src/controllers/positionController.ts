import { Request, Response } from 'express';
import { prisma } from '../prisma/client';  // Asegúrate de que Prisma esté configurado

export const getCandidatesByPosition = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const candidates = await prisma.application.findMany({
            where: { positionId: Number(id) },
            include: {
                candidate: true,
                interview: true,
            },
        });

        const result = candidates.map((candidate) => ({
            fullName: `${candidate.candidate.firstName} ${candidate.candidate.lastName}`,
            current_interview_step: candidate.currentInterviewStep,
            average_score: candidate.interview.reduce(
                (acc, interview) => acc + interview.score,
                0
            ) / candidate.interview.length,
        }));

        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch candidates.' });
    }
};
