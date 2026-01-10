from tortoise import BaseDBAsyncClient

RUN_IN_TRANSACTION = True


async def upgrade(db: BaseDBAsyncClient) -> str:
    return """
        CREATE TABLE IF NOT EXISTS "departments" (
    "id" UUID NOT NULL PRIMARY KEY,
    "code" VARCHAR(10) NOT NULL UNIQUE,
    "name" VARCHAR(100) NOT NULL,
    "description" TEXT,
    "head_of_department_id" UUID,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS "idx_departments_code_94b59c" ON "departments" ("code");
CREATE TABLE IF NOT EXISTS "users" (
    "id" UUID NOT NULL PRIMARY KEY,
    "credential_id" VARCHAR(50) NOT NULL UNIQUE,
    "email" VARCHAR(255) NOT NULL UNIQUE,
    "hashed_password" VARCHAR(255) NOT NULL,
    "full_name" VARCHAR(100),
    "role" VARCHAR(7) NOT NULL DEFAULT 'student',
    "year_of_study" INT,
    "contact_number" VARCHAR(20),
    "address" TEXT,
    "is_active" BOOL NOT NULL DEFAULT True,
    "is_superuser" BOOL NOT NULL DEFAULT False,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "department_id" UUID REFERENCES "departments" ("id") ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS "idx_users_credent_7d3823" ON "users" ("credential_id");
CREATE INDEX IF NOT EXISTS "idx_users_email_133a6f" ON "users" ("email");
COMMENT ON COLUMN "users"."role" IS 'ADMIN: admin\nTEACHER: teacher\nSTUDENT: student\nPARENT: parent';
CREATE TABLE IF NOT EXISTS "courses" (
    "id" UUID NOT NULL PRIMARY KEY,
    "code" VARCHAR(20) NOT NULL UNIQUE,
    "name" VARCHAR(100) NOT NULL,
    "description" TEXT,
    "credits" INT NOT NULL DEFAULT 3,
    "semester" INT NOT NULL DEFAULT 1,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "department_id" UUID NOT NULL REFERENCES "departments" ("id") ON DELETE CASCADE,
    "teacher_id" UUID NOT NULL REFERENCES "users" ("id") ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS "attendance" (
    "id" UUID NOT NULL PRIMARY KEY,
    "date" DATE NOT NULL,
    "status" VARCHAR(7) NOT NULL DEFAULT 'present',
    "remarks" TEXT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "course_id" UUID NOT NULL REFERENCES "courses" ("id") ON DELETE CASCADE,
    "student_id" UUID NOT NULL REFERENCES "users" ("id") ON DELETE CASCADE,
    CONSTRAINT "uid_attendance_student_f73f73" UNIQUE ("student_id", "course_id", "date")
);
COMMENT ON COLUMN "attendance"."status" IS 'PRESENT: present\nABSENT: absent\nLATE: late\nEXCUSED: excused';
CREATE TABLE IF NOT EXISTS "announcements" (
    "id" UUID NOT NULL PRIMARY KEY,
    "title" VARCHAR(200) NOT NULL,
    "content" TEXT NOT NULL,
    "is_global" BOOL NOT NULL DEFAULT True,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "author_id" UUID NOT NULL REFERENCES "users" ("id") ON DELETE CASCADE,
    "target_course_id" UUID REFERENCES "courses" ("id") ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS "schedules" (
    "id" UUID NOT NULL PRIMARY KEY,
    "room" VARCHAR(50) NOT NULL,
    "day_of_week" VARCHAR(9) NOT NULL,
    "start_time" TIMETZ NOT NULL,
    "end_time" TIMETZ NOT NULL,
    "course_id" UUID NOT NULL REFERENCES "courses" ("id") ON DELETE CASCADE
);
COMMENT ON COLUMN "schedules"."day_of_week" IS 'MONDAY: monday\nTUESDAY: tuesday\nWEDNESDAY: wednesday\nTHURSDAY: thursday\nFRIDAY: friday\nSATURDAY: saturday\nSUNDAY: sunday';
CREATE TABLE IF NOT EXISTS "grades" (
    "id" UUID NOT NULL PRIMARY KEY,
    "assessment_type" VARCHAR(10) NOT NULL,
    "score" DECIMAL(5,2) NOT NULL,
    "max_score" DECIMAL(5,2) NOT NULL DEFAULT 100,
    "remarks" TEXT,
    "is_published" BOOL NOT NULL DEFAULT False,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "course_id" UUID NOT NULL REFERENCES "courses" ("id") ON DELETE CASCADE,
    "student_id" UUID NOT NULL REFERENCES "users" ("id") ON DELETE CASCADE,
    CONSTRAINT "uid_grades_student_c8c8ac" UNIQUE ("student_id", "course_id", "assessment_type")
);
COMMENT ON COLUMN "grades"."assessment_type" IS 'ASSIGNMENT: assignment\nQUIZ: quiz\nMIDTERM: midterm\nFINAL: final\nPROJECT: project';
CREATE TABLE IF NOT EXISTS "resources" (
    "id" UUID NOT NULL PRIMARY KEY,
    "name" VARCHAR(100) NOT NULL,
    "type" VARCHAR(9) NOT NULL,
    "location" VARCHAR(200),
    "description" TEXT,
    "is_available" BOOL NOT NULL DEFAULT True,
    "metadata" JSONB,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
COMMENT ON COLUMN "resources"."type" IS 'ROOM: room\nLAB: lab\nLIBRARY: library\nEQUIPMENT: equipment\nVEHICLE: vehicle';
CREATE TABLE IF NOT EXISTS "messages" (
    "id" UUID NOT NULL PRIMARY KEY,
    "content" TEXT NOT NULL,
    "is_read" BOOL NOT NULL DEFAULT False,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "receiver_id" UUID NOT NULL REFERENCES "users" ("id") ON DELETE CASCADE,
    "sender_id" UUID NOT NULL REFERENCES "users" ("id") ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS "notifications" (
    "id" UUID NOT NULL PRIMARY KEY,
    "title" VARCHAR(200) NOT NULL,
    "message" TEXT NOT NULL,
    "is_read" BOOL NOT NULL DEFAULT False,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "user_id" UUID NOT NULL REFERENCES "users" ("id") ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS "aerich" (
    "id" SERIAL NOT NULL PRIMARY KEY,
    "version" VARCHAR(255) NOT NULL,
    "app" VARCHAR(100) NOT NULL,
    "content" JSONB NOT NULL
);
CREATE TABLE IF NOT EXISTS "enrollments" (
    "users_id" UUID NOT NULL REFERENCES "users" ("id") ON DELETE CASCADE,
    "course_id" UUID NOT NULL REFERENCES "courses" ("id") ON DELETE CASCADE
);
CREATE UNIQUE INDEX IF NOT EXISTS "uidx_enrollments_users_i_396181" ON "enrollments" ("users_id", "course_id");"""


async def downgrade(db: BaseDBAsyncClient) -> str:
    return """
        """


MODELS_STATE = (
    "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"
)
