const CODE_OWNER_GITHUB_IDS: Record<string, string> = {
  heinvv: '11960838',
  'Batsirai-sudo': '61553241',
};

const githubIds = new Set(Object.values(CODE_OWNER_GITHUB_IDS));

export interface CodeOwnerCandidate {
  email: string | null;
  emailVerified: boolean;
  githubId: string | null;
}

export function matchesCodeOwner({ email, emailVerified, githubId }: CodeOwnerCandidate, codeOwnerEmails: string | undefined): boolean {
  if (githubId && githubIds.has(githubId)) return true;
  if (!email || !emailVerified) return false;
  return (codeOwnerEmails ?? '').split(',').map((address) => address.trim().toLowerCase()).includes(email.toLowerCase());
}
