export function normalizeBlocks(contents) {
  if (!contents) {
    return [];
  }

  if (Array.isArray(contents)) {
    return contents;
  }

  if (Array.isArray(contents.blocks)) {
    return contents.blocks;
  }

  return [];
}
