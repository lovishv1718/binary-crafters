import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-vercel-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "posts" ALTER COLUMN "author" SET DEFAULT 'BINARYCRAFTERS Team';
  ALTER TABLE "_posts_v" ALTER COLUMN "version_author" SET DEFAULT 'BINARYCRAFTERS Team';
  ALTER TABLE "site_settings" ALTER COLUMN "phone" SET DEFAULT '+91 7009585170';
  ALTER TABLE "site_settings" ALTER COLUMN "email" SET DEFAULT 'craftersbinary@gmail.com';
  ALTER TABLE "site_settings" ALTER COLUMN "location" DROP DEFAULT;
  ALTER TABLE "site_settings" ALTER COLUMN "hero_eyebrow" SET DEFAULT 'Digital studio';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "posts" ALTER COLUMN "author" SET DEFAULT 'Binary Crafters Team';
  ALTER TABLE "_posts_v" ALTER COLUMN "version_author" SET DEFAULT 'Binary Crafters Team';
  ALTER TABLE "site_settings" ALTER COLUMN "phone" SET DEFAULT '604-603-2201';
  ALTER TABLE "site_settings" ALTER COLUMN "email" SET DEFAULT 'info@binarycrafters.com';
  ALTER TABLE "site_settings" ALTER COLUMN "location" SET DEFAULT 'Vancouver, Canada';
  ALTER TABLE "site_settings" ALTER COLUMN "hero_eyebrow" SET DEFAULT 'Digital studio · Vancouver';`)
}
