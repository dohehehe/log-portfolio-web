export const ADMIN_UID = "41c67a1c-bbbb-4ef5-9444-ebaae9a79acc";

export function isAdminUser(user) {
  return user?.id === ADMIN_UID;
}
