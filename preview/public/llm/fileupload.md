---
category: Forms
---

# FileUpload

File upload with drag & drop zone, compact input-style, or primary button variant.

**Import:** `import { FileUpload } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `variant` | `'dropzone' | 'button'` | 'dropzone' |  | Visual variant — large zone or compact button. |
| `buttonStyle` | `'default' | 'primary'` | 'default' |  | Button variant style — neutral input or primary orange button. |
| `showFileList` | `boolean` | true |  | Show uploaded file list below component. |
| `value` | `File[]` | — |  | Controlled file list. Pass [] to hide files (e.g. after processing upload elsewhere). |
| `onFiles` | `(files: File[]) => void` | — |  | Callback with selected files. |
| `onReject` | `(rejected: { file: File; reason: "size" | "duplicate" }[]) => void` | — |  | Files the kit rejected (over maxSize, duplicate in multiple). The rest of the batch is still accepted. |
| `accept` | `string` | — |  | Allowed file types (e.g. 'image/*,.pdf'). |
| `multiple` | `boolean` | false |  | Allow multiple files. |
| `maxSize` | `number` | — |  | Max file size in bytes. Rejects only oversized files, not the whole batch. |
| `dedupe` | `boolean` | true |  | In multiple mode skip files already in the list (name + size + lastModified). |
| `disabled` | `boolean` | false |  | Disable upload. |
| `label` | `string` | — |  | Label text. |
| `helperText` | `string` | — |  | Helper text under the zone. |
| `buttonLabel` | `string` | — |  | Button variant text (overrides the file name). |
| `error` | `boolean | string` | — |  | Error state. |
| `style / className` | `CSSProperties / string` | — |  | Applied to the root element. |
| `...rest` | `HTMLAttributes<HTMLDivElement>` | — |  | aria-*, data-*, id and other div attributes pass through to the root. |

## Usage

```tsx
<FileUpload label="Documents" accept="image/*,.pdf" multiple onFiles={handleFiles} />
<FileUpload variant="button" label="Avatar" accept="image/*" />
<FileUpload variant="button" buttonStyle="primary" label="Upload" showFileList={false} />

// Controlled — grab file immediately, don't show filename
<FileUpload value={[]} onFiles={(files) => handleUpload(files)} />
```
