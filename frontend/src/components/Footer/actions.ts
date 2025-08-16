"use server";

const BASE_URL = process.env.BACKEND_URL;

async function getFormSubmissions() {
  const response = await fetch(`${BASE_URL}/form-submissions`, {
    cache: "no-store",
  });

  const data = await response.json();
  return data;
}

export async function handleSubscribe(email: string) {
  const formSubmissions = await getFormSubmissions();

  const isEmailAlreadySubscribed = formSubmissions.data.some(
    (submission: { email: string }) => submission.email === email,
  );

  if (isEmailAlreadySubscribed) {
    return { message: "Email already subscribed" };
  }

  await fetch(`${BASE_URL}/form-submissions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ data: { email } }),
  });

  return { message: "Success" };
}
