import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { e2eEnv } from '../../playwright.config';

/**
 * Reset database E2E sebelum seluruh tes: migrate:fresh + seeder inti + E2eSeeder.
 */
export default function globalSetup(): void {
    writeFileSync(e2eEnv.DB_DATABASE, '');

    const env = { ...process.env, ...e2eEnv };
    const artisan = (...args: string[]) => execFileSync('php', ['artisan', ...args, '--force'], { env, stdio: 'pipe' });

    artisan('migrate:fresh', '--seed');
    artisan('db:seed', '--class=E2eSeeder');
}
