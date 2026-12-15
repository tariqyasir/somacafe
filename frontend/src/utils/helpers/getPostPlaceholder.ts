export function getPostPlaceholder(type: string, isEdit?: boolean) {
  if (isEdit) {
    return 'Type something...';
  }

  if (type === 'comment') {
    return 'Post your comment';
  }

  if (type === 'poll') {
    return 'Ask a question...';
  }

  if (type === 'quote') {
    return 'Add comment';
  }

  return `What's happening?`;
}
