-- CreateTable
CREATE TABLE "FlagRateLimit" (
    "id" TEXT NOT NULL,
    "bucketKey" TEXT NOT NULL,
    "challengeSlug" TEXT NOT NULL,
    "windowStart" TIMESTAMP(3) NOT NULL,
    "attempts" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "FlagRateLimit_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "FlagRateLimit_bucketKey_challengeSlug_windowStart_key"
ON "FlagRateLimit"("bucketKey", "challengeSlug", "windowStart");

-- CreateIndex
CREATE INDEX "FlagRateLimit_windowStart_idx" ON "FlagRateLimit"("windowStart");
