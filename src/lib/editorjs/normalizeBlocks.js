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

export function normalizeEditorData(contents) {
  return { blocks: normalizeBlocks(contents) };
}
