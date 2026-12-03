CREATE TABLE "Space" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Space_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "SpaceBooking" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "spaceId" TEXT NOT NULL,
    "startAt" TIMESTAMP(3) NOT NULL,
    "endAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "SpaceBooking_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Space_name_key" ON "Space"("name");
CREATE INDEX "SpaceBooking_spaceId_startAt_endAt_idx" ON "SpaceBooking"("spaceId", "startAt", "endAt");
CREATE INDEX "SpaceBooking_userId_startAt_idx" ON "SpaceBooking"("userId", "startAt");
ALTER TABLE "SpaceBooking" ADD CONSTRAINT "SpaceBooking_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "SpaceBooking" ADD CONSTRAINT "SpaceBooking_spaceId_fkey" FOREIGN KEY ("spaceId") REFERENCES "Space"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

INSERT INTO "Space" ("id", "name", "description") VALUES
('50bca3cb-730f-438e-8aa9-d798d3dc4e15', 'Reading Room', 'Shared tables in the main reading room.'),
('25308264-455f-49ec-83d4-c281625f736e', 'Quiet Study Room', 'A quiet room for focused individual study.'),
('7d64c4da-ea1d-41f5-a595-203f3ec2f830', 'Community Table', 'A shared space for small study groups.'),
('a4d36a84-b7c9-4137-bbca-1df4794493ca', 'Window Nook', 'A small quiet spot by the library windows.');
