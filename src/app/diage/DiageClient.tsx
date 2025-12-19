"use client";

import { useRef, useState } from "react";
import PageShell from "../(site)/_components/PageShell";

type Priority = "Routine" | "Urgent" | "STAT";

export default function DiageClient() {
  const fileInput = useRef<HTMLInputElement | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [priority, setPriority] = useState<Priority>("Routine");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState("");

  const onFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const target = event.target;
    if (!target?.files) return;
    setFiles(Array.from(target.files));
    setStatus("");
  };

  const prettySize = (bytes: number) => {
    if (bytes === 0) return "0 B";
    const units = ["B", "KB", "MB", "GB"];
    const power = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
    const size = bytes / 1024 ** power;
    return `${size.toFixed(size >= 10 || power === 0 ? 0 : 1)} ${units[power]}`;
  };

  const submit = async () => {
    if (!files.length) {
      setStatus("Add at least one study before queuing the upload.");
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 600));
    setStatus(
      `Queued ${files.length} file${files.length > 1 ? "s" : ""} as ${priority} priority.`
    );
    setNotes("");
    setFiles([]);
    if (fileInput.current) {
      fileInput.current.value = "";
    }
  };

  return (
    <PageShell>
      <section className="upload">
        <div className="upload-card">
          <h1>Upload medical imagery to diag image</h1>
          <p className="intro">
            Securely stage radiology studies, ultrasound captures, and pathology slides before routing them to your U.S.
            partners. diag image keeps files encrypted in transit, records every reviewer, and tracks when protected health
            information leaves the workspace.
          </p>

          <form className="upload-form" onSubmit={(e) => e.preventDefault()}>
            <label className="dropzone">
              <input
                ref={fileInput}
                className="dropzone-input"
                type="file"
                accept=".dcm,.zip,.jpg,.jpeg,.png,.tiff"
                multiple
                onChange={onFileChange}
              />
              <div className="dropzone-inner">
                <p className="dropzone-title">Drag and drop studies, or click to browse</p>
                <p className="dropzone-hint">
                  Supports DICOM bundles, compressed archives, and high-resolution image formats.
                </p>
              </div>
            </label>

            {files.length > 0 ? (
              <div className="file-list">
                <p className="file-list-title">Files ready for triage</p>
                <ul>
                  {files.map((file) => (
                    <li key={file.name} className="file-item">
                      <span>{file.name}</span>
                      <span className="file-size">{prettySize(file.size)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="meta">
              <label className="meta-field">
                <span>Clinical priority</span>
                <select value={priority} onChange={(e) => setPriority(e.target.value as Priority)}>
                  <option value="Routine">Routine</option>
                  <option value="Urgent">Urgent</option>
                  <option value="STAT">STAT</option>
                </select>
              </label>
              <label className="meta-field">
                <span>Notes for reviewers</span>
                <textarea
                  value={notes}
                  rows={4}
                  placeholder="Include modality, contrast agents, or critical questions"
                  onChange={(e) => setNotes(e.target.value)}
                />
              </label>
            </div>

            <button className="submit" type="button" disabled={!files.length} onClick={submit}>
              Queue upload
            </button>
            {status ? <p className="status">{status}</p> : null}
          </form>
        </div>

        <aside className="sidebar">
          <h2>Upload checklist</h2>
          <ul>
            <li>Confirm PHI has been authorized for sharing with diag image reviewers.</li>
            <li>Ensure at least one reference series accompanies each DICOM zip upload.</li>
            <li>Add bedside observations or requisition notes so specialists act faster.</li>
            <li>Wait for the confirmation banner before closing this browser tab.</li>
          </ul>
        </aside>
      </section>
    </PageShell>
  );
}
