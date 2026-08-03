-- CreateTable
CREATE TABLE "userSchema" (
    "Id" SERIAL NOT NULL,
    "user_name" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "userSchema_pkey" PRIMARY KEY ("Id")
);

-- CreateIndex
CREATE UNIQUE INDEX "userSchema_password_key" ON "userSchema"("password");

-- CreateIndex
CREATE UNIQUE INDEX "userSchema_email_key" ON "userSchema"("email");
