"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type UploadPostFormProps = {
  ownerId?: string;
};

export default function UploadPostForm({ ownerId }: UploadPostFormProps) {
  const [status, setStatus] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus(null);

    if (!ownerId) {
      setStatus("Missing owner profile. Please sign in again.");
      return;
    }

    const formData = new FormData(event.currentTarget);
    const file = formData.get("image") as File | null;
    const title = String(formData.get("title") ?? "");
    const caption = String(formData.get("caption") ?? "");
    const tags = String(formData.get("tags") ?? "")
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

    if (!file || !file.size) {
      setStatus("Please select an image to upload.");
      return;
    }

    setIsSubmitting(true);

    try {
      const supabase = createClient();
      const filePath = `${ownerId}/${Date.now()}-${file.name}`;

      const { error: uploadError } = await supabase.storage
        .from("post-media")
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: false,
        });

      if (uploadError) {
        throw uploadError;
      }

      const { data: publicData } = supabase.storage
        .from("post-media")
        .getPublicUrl(filePath);

      const { error: insertError } = await supabase.from("posts").insert({
        owner_id: ownerId,
        title,
        caption,
        tags,
        media_url: publicData.publicUrl,
      });

      if (insertError) {
        throw insertError;
      }

      event.currentTarget.reset();
      setStatus("Post uploaded successfully.");
    } catch (error) {
      if (error instanceof Error) {
        setStatus(error.message);
      } else {
        setStatus("Upload failed. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="text-sm text-slate-600">
        Post title
        <input
          name="title"
          placeholder="Hydra Glow Facial"
          className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm"
          required
        />
      </label>
      <label className="text-sm text-slate-600">
        Caption
        <textarea
          name="caption"
          rows={3}
          placeholder="Describe the treatment..."
          className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm"
          required
        />
      </label>
      <label className="text-sm text-slate-600">
        Tags (comma separated)
        <input
          name="tags"
          placeholder="facial, glow, hydration"
          className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm"
        />
      </label>
      <label className="text-sm text-slate-600">
        Image
        <input
          name="image"
          type="file"
          accept="image/*"
          className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm"
          required
        />
      </label>
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-full bg-slate-900 px-6 py-2 text-sm font-semibold text-white disabled:opacity-60"
      >
        {isSubmitting ? "Uploading..." : "Upload post"}
      </button>
      {status ? <p className="text-xs text-slate-500">{status}</p> : null}
    </form>
  );
}
