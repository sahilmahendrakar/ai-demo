"use server";

import { revalidatePath } from "next/cache";

import {
  createStudentPost,
  normalizeTags,
  type Audience,
} from "./lib/posts";

export type CreatePostState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: {
    name?: string;
    gradYear?: string;
    title?: string;
    body?: string;
  };
};

const ALLOWED_AUDIENCES: Audience[] = ["Students", "Alumni", "All"];

function parseGradYear(raw: FormDataEntryValue | null): {
  value?: number;
  error?: string;
} {
  if (raw == null || raw === "") {
    return { error: "Add your grad year." };
  }
  const parsed = Number.parseInt(String(raw), 10);
  if (!Number.isFinite(parsed)) {
    return { error: "Grad year must be a number." };
  }
  const currentYear = new Date().getFullYear();
  if (parsed < 1950 || parsed > currentYear + 8) {
    return { error: "That grad year looks off — try again." };
  }
  return { value: parsed };
}

export async function createStudentPostAction(
  _prevState: CreatePostState,
  formData: FormData,
): Promise<CreatePostState> {
  const name = String(formData.get("name") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  const tagsRaw = String(formData.get("tags") ?? "");
  const audienceRaw = String(formData.get("audience") ?? "Students");
  const audience: Audience = ALLOWED_AUDIENCES.includes(audienceRaw as Audience)
    ? (audienceRaw as Audience)
    : "Students";

  const gradYear = parseGradYear(formData.get("gradYear"));

  const fieldErrors: NonNullable<CreatePostState["fieldErrors"]> = {};
  if (!name) {
    fieldErrors.name = "Add your name so Engineers know who's posting.";
  } else if (name.length > 80) {
    fieldErrors.name = "Name is too long.";
  }
  if (gradYear.error) {
    fieldErrors.gradYear = gradYear.error;
  }
  if (!title) {
    fieldErrors.title = "Give your post a quick title.";
  } else if (title.length > 140) {
    fieldErrors.title = "Title must be 140 characters or fewer.";
  }
  if (!body) {
    fieldErrors.body = "Your post is empty.";
  } else if (body.length > 4000) {
    fieldErrors.body = "Post is too long — keep it under 4000 characters.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Fix the highlighted fields and try again.",
      fieldErrors,
    };
  }

  try {
    await createStudentPost({
      name,
      gradYear: gradYear.value!,
      audience,
      title,
      body,
      tags: normalizeTags(tagsRaw),
    });
  } catch (error) {
    console.error("Failed to create student post", error);
    return {
      status: "error",
      message:
        "Couldn't save your post — check Firebase config or try again in a moment.",
    };
  }

  revalidatePath("/");

  return {
    status: "success",
    message: "Posted to the forum.",
  };
}
