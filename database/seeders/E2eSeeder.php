<?php

namespace Database\Seeders;

use App\Models\Core\Role;
use App\Models\Core\StudyProgram;
use App\Models\Dosen\Lecturer;
use App\Models\Kelas\CourseClass;
use App\Models\Kelas\CourseOffering;
use App\Models\Kurikulum\Course;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

/**
 * Data fixture untuk tes end-to-end Playwright (tests/e2e/).
 *
 * Tidak dipanggil DatabaseSeeder — hanya dijalankan oleh tests/e2e/global-setup.ts
 * lewat `php artisan db:seed --class=E2eSeeder`. Idempotent (updateOrCreate).
 *
 * Skenario: dua dosen di prodi yang sama, masing-masing mengampu satu kelas,
 * untuk menguji "dosen A tidak bisa membuka kelas dosen B" (403).
 */
class E2eSeeder extends Seeder
{
    public const PASSWORD = 'e2e-rahasia-123';

    public function run(): void
    {
        $program = StudyProgram::query()->firstOrFail();
        $role = Role::where('code', 'dosen')->firstOrFail();

        $course = Course::updateOrCreate(
            ['code' => 'E2E101'],
            ['study_program_id' => $program->id, 'name' => 'Pengantar Pengujian E2E', 'credits' => 3, 'status' => 'aktif'],
        );

        $offering = CourseOffering::updateOrCreate(
            ['course_id' => $course->id, 'academic_year' => '2026/2027', 'term' => 'ganjil'],
            ['quota' => 40, 'status' => 'dibuka'],
        );

        foreach (['a' => 'A', 'b' => 'B'] as $key => $classCode) {
            $user = User::updateOrCreate(
                ['email' => "dosen.{$key}.e2e@az-zahra.ac.id"],
                [
                    'name' => "Dosen {$classCode} E2E",
                    'username' => "dosen_{$key}_e2e",
                    'password' => Hash::make(self::PASSWORD),
                    'unit_id' => $program->organizational_unit_id,
                    'status' => 'aktif',
                    'email_verified_at' => now(),
                ],
            );

            if (! $user->roles()->where('role_id', $role->id)->exists()) {
                $user->roles()->attach($role->id, ['unit_id' => $program->organizational_unit_id, 'assigned_at' => now()]);
            }

            $lecturer = Lecturer::updateOrCreate(
                ['nidn_nidk' => "E2E000000{$classCode}"],
                ['user_id' => $user->id, 'study_program_id' => $program->id, 'status' => 'aktif'],
            );

            $class = CourseClass::updateOrCreate(
                ['course_offering_id' => $offering->id, 'code' => $classCode],
                ['capacity' => 40, 'status' => 'aktif'],
            );

            $class->lecturers()->syncWithoutDetaching([$lecturer->id => ['role' => 'pengampu']]);
        }
    }
}
