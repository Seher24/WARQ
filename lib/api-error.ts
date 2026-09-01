export function jsonError(error: unknown) {
  if (error instanceof Error) {
    return {
      error: error.message,
    };
  }

  return {
    error: "An unexpected error occurred",
  };
}
