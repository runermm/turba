"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { isThetaError } from "@theta/api-client";
import { Button } from "@/components/ui/Button";
import { Dialog, DialogBody, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/Dialog";
import { Textarea } from "@/components/ui/Textarea";
import { staffRemovePost } from "@/lib/api/contentReports";
import { useMe } from "@/lib/hooks/useConversations";
import { useT } from "@/lib/i18n/client";
import m from "@/lib/i18n/messages/staffRemoval";

/** Whether the reader is a site admin, who gets "Fjern som Turba-admin" on every post and comment. */
export function useIsSiteAdmin(): boolean {
  const { data: me } = useMe();
  return me?.can?.administerSite === true;
}

/**
 * TURBA: A SITE ADMIN REMOVES A POST OR COMMENT STRAIGHT FROM ITS MENU, as
 * Turba's, with no report filed first (`POST /admin/posts/{id}/hide|delete`).
 * `onRemoved` takes the row off the screen, as the author's own delete does.
 */
export function StaffRemoveDialog({
  open,
  postId,
  isComment,
  onClose,
  onRemoved,
}: {
  open: boolean;
  postId: number;
  isComment: boolean;
  onClose: () => void;
  onRemoved: () => void;
}) {
  const t = useT(m);
  const [note, setNote] = useState("");
  const remove = useMutation({
    mutationFn: (action: "hide" | "delete") => staffRemovePost(postId, action, note.trim() || null),
    onSuccess: () => {
      onClose();
      onRemoved();
    },
  });
  if (!open) return null;
  return (
    <Dialog open onClose={onClose}>
      <DialogHeader onClose={onClose}>
        <DialogTitle>{t.title(isComment)}</DialogTitle>
      </DialogHeader>
      <DialogBody className="space-y-4 text-sm text-foreground">
        <p>{t.intro(isComment)}</p>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1" htmlFor={`staff-remove-note-${postId}`}>
            {t.noteLabel}
          </label>
          <Textarea
            id={`staff-remove-note-${postId}`}
            value={note}
            maxLength={1000}
            rows={3}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>
        {remove.error && (
          <p className="text-destructive" role="alert">
            {isThetaError(remove.error) && remove.error.message ? remove.error.message : t.failed}
          </p>
        )}
      </DialogBody>
      <DialogFooter>
        <Button variant="outline" disabled={remove.isPending} onClick={() => remove.mutate("hide")}>
          {t.hide}
        </Button>
        <Button variant="destructive" disabled={remove.isPending} onClick={() => remove.mutate("delete")}>
          {remove.isPending ? t.working : t.delete}
        </Button>
      </DialogFooter>
    </Dialog>
  );
}
