import { useMutation } from '@tanstack/react-query'
import { ErrorMessage } from '../../../components/ErrorMessage'
import { FileInput } from '../../../components/FileInput'
import { attachmentRules, formatSize, saveFile } from '../../../lib/files'
import { taskApi } from '../api/taskApi'
import { useAttachments, useDeleteAttachment, useUploadAttachment } from '../api/taskQueries'
import type { Attachment } from '../types'

export function Attachments({ taskId }: { taskId: number }) {
  const attachments = useAttachments(taskId)
  const upload = useUploadAttachment(taskId)
  const remove = useDeleteAttachment(taskId)
  const download = useMutation({
    mutationFn: async (file: Attachment) =>
      saveFile(await taskApi.download(taskId, file.id), file.originalName),
  })
  const actionError = remove.error ?? download.error

  return (
    <section className="attachments" aria-labelledby="attachments-title">
      <h2 id="attachments-title">Attachments</h2>
      <FileInput
        label="Add a file (image or PDF, up to 5 MB)"
        rules={attachmentRules}
        isUploading={upload.isPending}
        error={upload.error}
        onSelect={(file) => upload.mutate(file)}
      />

      {attachments.isPending && <p className="empty">Loading attachments…</p>}
      {attachments.error && (
        <ErrorMessage error={attachments.error} onRetry={() => attachments.refetch()} />
      )}
      {attachments.data?.length === 0 && <p className="empty">No files yet.</p>}
      <ul className="task-list">
        {attachments.data?.map((file) => (
          <li key={file.id} className="task">
            <span className="task-title">{file.originalName}</span>
            <span className="muted">{formatSize(file.size)}</span>
            <button
              type="button"
              aria-label={`Download ${file.originalName}`}
              disabled={download.isPending}
              onClick={() => download.mutate(file)}
            >
              Download
            </button>
            <button
              type="button"
              aria-label={`Delete ${file.originalName}`}
              disabled={remove.isPending}
              onClick={() => remove.mutate(file.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
      {actionError && <ErrorMessage error={actionError} />}
    </section>
  )
}
