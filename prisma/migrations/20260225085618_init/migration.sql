-- CreateTable
CREATE TABLE "User1" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "hashedPassword" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "User1_id_key" ON "User1"("id");

-- CreateIndex
CREATE UNIQUE INDEX "User1_email_key" ON "User1"("email");
