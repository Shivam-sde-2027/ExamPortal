import { spawn } from 'child_process';

// AI-based proctoring for exams
export const startProctoring = (req, res) => {
    try {
        const { examId } = req.params;

        // Example: Start a Python script for AI-based proctoring
        const proctoringProcess = spawn('python', ['proctoring.py', examId]);

        proctoringProcess.stdout.on('data', (data) => {
            console.log(`Proctoring Output: ${data}`);
        });

        proctoringProcess.stderr.on('data', (data) => {
            console.error(`Proctoring Error: ${data}`);
        });

        proctoringProcess.on('close', (code) => {
            console.log(`Proctoring process exited with code ${code}`);
        });

        res.status(200).json({ message: 'Proctoring started for exam', examId });
    } catch (error) {
        res.status(500).json({ message: 'Error starting proctoring', error });
    }
};