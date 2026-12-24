import { getCloudflareDb } from "@/app/lib/cloudflare";
import { statement } from "@/app/lib/cloud-db";
import {
  getAdminProfilePhoto,
  getAdminProfilePhotoUrl,
} from "@/app/lib/profile-photo";

export type RegisteredUser = {
  id: string;
  name: string;
  email: string;
  emailVerified: number;
  image: string | null;
  avatarUrl: string | null;
  createdAt: string;
  updatedAt: string;
  sessionCount: number;
  savedJobs: number;
  archivedJobs: number;
};

type RegisteredUserRow = Omit<RegisteredUser, "avatarUrl"> & {
  profileContentJson: string | null;
  profilePhotoUpdatedAt: string | null;
};

function readProfilePhotoUrl(contentJson: string | null) {
  if (!contentJson) {
    return "";
  }

  try {
    const parsed = JSON.parse(contentJson) as {
      contact?: { photoUrl?: unknown };
    };

    return typeof parsed.contact?.photoUrl === "string"
      ? parsed.contact.photoUrl
      : "";
  } catch {
    return "";
  }
}

export async function getUserAvatarUrl(
  userId: string,
  fallback: string | null,
) {
  const [profile, profilePhoto] = await Promise.all([
    statement(
      `
          SELECT content_json AS contentJson
          FROM resume_profiles
          WHERE id = ?
      `,
      [`profile:${userId}`],
    ).first<{ contentJson: string | null }>(),
    getAdminProfilePhoto(userId),
  ]);

  if (profilePhoto?.updatedAt) {
    return getAdminProfilePhotoUrl(userId, profilePhoto.updatedAt);
  }

  return readProfilePhotoUrl(profile?.contentJson ?? null) || fallback;
}

export async function getRegisteredUsers() {
  const result = await statement(
    `
        WITH session_counts AS (
          SELECT "userId", COUNT(*) AS sessionCount
          FROM "session"
          GROUP BY "userId"
        ),
        job_counts AS (
          SELECT
            state.user_id,
            COUNT(state.bookmarked_at) AS savedJobs,
            COUNT(state.archived_at) AS archivedJobs
          FROM job_user_state AS state
          JOIN jobs ON jobs.id = state.job_id AND jobs.deleted_at IS NULL
          WHERE state.bookmarked_at IS NOT NULL OR state.archived_at IS NOT NULL
          GROUP BY state.user_id
        )
        SELECT
          "user"."id",
          "user"."name",
          "user"."email",
          "user"."emailVerified",
          "user"."image",
          profile.content_json AS profileContentJson,
          profile_photo.updated_at AS profilePhotoUpdatedAt,
          "user"."createdAt",
          "user"."updatedAt",
          COALESCE(session_counts.sessionCount, 0) AS sessionCount,
          COALESCE(job_counts.savedJobs, 0) AS savedJobs,
          COALESCE(job_counts.archivedJobs, 0) AS archivedJobs
        FROM "user"
        LEFT JOIN session_counts
          ON session_counts."userId" = "user"."id"
        LEFT JOIN resume_profiles AS profile
          ON profile.id = 'profile:' || "user"."id"
        LEFT JOIN profile_photos AS profile_photo
          ON profile_photo.user_id = "user"."id"
        LEFT JOIN job_counts
          ON job_counts.user_id = "user"."id"
        ORDER BY "user"."createdAt" DESC
    `,
  ).all<RegisteredUserRow>();

  return result.results.map(
    ({ profileContentJson, profilePhotoUpdatedAt, ...user }) => {
      const profilePhotoUrl = profilePhotoUpdatedAt
        ? getAdminProfilePhotoUrl(user.id, profilePhotoUpdatedAt)
        : readProfilePhotoUrl(profileContentJson);

      return {
        ...user,
        avatarUrl: profilePhotoUrl || user.image,
      };
    },
  );
}

export async function deleteRegisteredUser(userId: string) {
  const db = getCloudflareDb();
  const results = await db.batch([
    db
      .prepare(`DELETE FROM job_user_state WHERE user_id = ?`)
      .bind(userId),
    db
      .prepare(`DELETE FROM resume_profiles WHERE id = ?`)
      .bind(`profile:${userId}`),
    db
      .prepare(`DELETE FROM app_admins WHERE user_id = ?`)
      .bind(userId),
    db.prepare(`DELETE FROM "user" WHERE id = ?`).bind(userId),
  ]);

  return results.at(-1);
}
