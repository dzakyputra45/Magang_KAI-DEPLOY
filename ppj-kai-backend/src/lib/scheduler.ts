import type { Request, Response, NextFunction } from 'express';
import prisma from '../config/database';
import { startWindow } from '../utils/schedule';

const INTERVAL_MS = 5 * 60 * 1000;
let running = false;

/** Catch up after downtime; conditional writes cannot overwrite a started task. */
export async function checkMissedTasks(now = new Date()): Promise<number> {
  if (running) return 0;
  running = true;
  try {
    const today = new Date(now.getTime() + 7 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const pendingTasks = await prisma.tugasPpj.findMany({
      where: { status: 'pending', tanggal: { lte: new Date(`${today}T00:00:00Z`) } },
      select: { id: true, tanggal: true, jamMulai: true },
    });
    let count = 0;
    for (const task of pendingTasks) {
      // Same window as start tracking; malformed stored times are left for a human.
      const window = startWindow(task.tanggal, task.jamMulai);
      if (!window || now.getTime() <= window.closesAt.getTime()) continue;
      const result = await prisma.tugasPpj.updateMany({
        where: { id: task.id, status: 'pending' }, data: { status: 'missed' },
      });
      count += result.count;
    }
    if (count) console.log(`[Scheduler] ${count} task(s) marked as missed.`);
    return count;
  } catch (error) {
    console.error('[Scheduler] Error checking missed tasks:', error);
    return 0;
  } finally { running = false; }
}

export function startMissedTaskScheduler() {
  void checkMissedTasks();
  return setInterval(() => { void checkMissedTasks(); }, INTERVAL_MS);
}

const SWEEP_MS = 60 * 1000;
let lastSweep = 0;

/** Serverless hosts have no timers between requests: sweep on API traffic instead, at most once a minute. */
export async function sweepMissedTasks(_req: Request, _res: Response, next: NextFunction) {
  const now = Date.now();
  if (now - lastSweep >= SWEEP_MS) {
    lastSweep = now;
    await checkMissedTasks(); // logs its own errors, never rejects
  }
  next();
}
