-- CreateTable
CREATE TABLE "Tournament" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "game" TEXT NOT NULL,
    "image" TEXT,
    "startDate" DATETIME NOT NULL,
    "endDate" DATETIME,
    "prizePool" TEXT,
    "participants" INTEGER NOT NULL DEFAULT 0,
    "maxParticipants" INTEGER,
    "registrationLink" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
