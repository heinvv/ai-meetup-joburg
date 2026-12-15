import { createAuth, type AuthEnv } from './auth';
import { matchesCodeOwner } from './codeOwners';

export interface ViewerEnv extends AuthEnv {
  CODE_OWNER_EMAILS?: string;
}

export interface Viewer {
  id: string;
  name: string;
  codeOwner: boolean;
}

export async function getViewer(env: ViewerEnv, request: Request): Promise<Viewer | undefined> {
  const session = await createAuth(env, new URL(request.url).origin).api.getSession({ headers: request.headers });
  if (!session) return undefined;
  const { id, name, email, emailVerified } = session.user;
  const github = await env.DB
    .prepare(`SELECT "accountId" AS githubId FROM "account" WHERE "userId" = ? AND "providerId" = 'github'`)
    .bind(id)
    .first<{ githubId: string }>();
  return { id, name, codeOwner: matchesCodeOwner({ email, emailVerified, githubId: github?.githubId ?? null }, env.CODE_OWNER_EMAILS) };
}
