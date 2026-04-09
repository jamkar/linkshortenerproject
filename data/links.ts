import { desc, eq } from 'drizzle-orm';

import db from '@/db';
import { shortenedLinks } from '@/db/schema';

export async function getLinksForUser(userId: string) {
    return db
        .select({
            id: shortenedLinks.id,
            shortCode: shortenedLinks.shortCode,
            url: shortenedLinks.url,
            createdAt: shortenedLinks.createdAt,
        })
        .from(shortenedLinks)
        .where(eq(shortenedLinks.userId, userId))
        .orderBy(desc(shortenedLinks.createdAt));
}