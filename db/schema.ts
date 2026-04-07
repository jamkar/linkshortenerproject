import { index, integer, pgTable, text, timestamp, varchar } from 'drizzle-orm/pg-core';

export const shortenedLinks = pgTable(
    'shortened_links',
    {
        id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
        userId: varchar('user_id', { length: 255 }).notNull(),
        shortCode: varchar('short_code', { length: 32 }).notNull().unique(),
        url: text('url').notNull(),
        createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
        updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
    },
    (table) => ({
        userIdIdx: index('shortened_links_user_id_idx').on(table.userId),
    })
);
