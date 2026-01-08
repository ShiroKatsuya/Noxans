-- RedefineTables
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Product" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "developer" TEXT NOT NULL,
    "categoryId" TEXT,
    "categoryType" TEXT NOT NULL DEFAULT 'Games',
    "image" TEXT NOT NULL,
    "description" TEXT,
    "denominations" TEXT NOT NULL,
    "isPopular" BOOLEAN NOT NULL DEFAULT false,
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "userInputType" TEXT NOT NULL DEFAULT 'game_id_zone_id',
    "gamePlatform" TEXT,
    CONSTRAINT "Product_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Product" ("categoryId", "categoryType", "createdAt", "denominations", "description", "developer", "id", "image", "isFeatured", "isPopular", "name", "slug") SELECT "categoryId", "categoryType", "createdAt", "denominations", "description", "developer", "id", "image", "isFeatured", "isPopular", "name", "slug" FROM "Product";
DROP TABLE "Product";
ALTER TABLE "new_Product" RENAME TO "Product";
CREATE UNIQUE INDEX "Product_slug_key" ON "Product"("slug");
CREATE TABLE "new_Promo" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "image" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "game" TEXT,
    "language" TEXT NOT NULL DEFAULT 'id',
    "startDate" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "endDate" DATETIME,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "link" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_Promo" ("category", "createdAt", "description", "endDate", "game", "id", "image", "isActive", "link", "startDate", "title") SELECT "category", "createdAt", "description", "endDate", "game", "id", "image", "isActive", "link", "startDate", "title" FROM "Promo";
DROP TABLE "Promo";
ALTER TABLE "new_Promo" RENAME TO "Promo";
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;
