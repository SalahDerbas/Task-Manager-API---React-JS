import { ErrorMessage } from '../../../components/ErrorMessage'
import { FileInput } from '../../../components/FileInput'
import { avatarRules } from '../../../lib/files'
import { useMe, useUploadAvatar } from '../api/authQueries'

export function ProfilePage() {
  const me = useMe()
  const upload = useUploadAvatar()

  if (me.isPending) return <p className="empty">Loading profile…</p>
  if (me.isLoadingError) return <ErrorMessage error={me.error} onRetry={() => me.refetch()} />

  const { name, email, role, avatarUrl } = me.data

  return (
    <>
      <title>Profile · Task Manager</title>
      <h1>{name}</h1>
      {/* alt="": the name is right above it, so the picture adds nothing to read out. */}
      {avatarUrl && <img className="avatar" src={avatarUrl} alt="" width={96} height={96} />}
      <dl className="details">
        <dt>Email</dt>
        <dd>{email}</dd>
        <dt>Role</dt>
        <dd>{role}</dd>
      </dl>
      <FileInput
        label="New picture (up to 2 MB)"
        rules={avatarRules}
        isUploading={upload.isPending}
        error={upload.error}
        onSelect={(file) => upload.mutate(file)}
      />
    </>
  )
}
