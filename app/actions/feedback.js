"use server";

export async function submitFeedback(prevState, formData) {
  const text = formData.get("text");
  const rating = formData.get("rating");

  if (!text) {
    return { error: "Feedback is required" };
  }

  // simulate DB/API delay
  await new Promise((res) => setTimeout(res, 1000));

  return {
    success: true,
    data: {
      id: Date.now(),
      text,
      rating: Number(rating),
    },
  };
}