
export function logError(error, context = "Application") {
  console.error(`[${context}] Something went wrong:`, error);
}

export function handleError(error, context = "Application") {
  logError(error, context);

  return {
    success: false,
    message: "Something went wrong. Please try again.",
  };
}
