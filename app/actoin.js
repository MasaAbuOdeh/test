"use server";

import { revalidateTag } from "next/cache";

export async function addEvent(formData) {
  const title = formData.get("title");

  await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    body: JSON.stringify({ title }),
  });

  // تحديث الكاش
  revalidateTag("events");
}