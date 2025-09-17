import React, { useRef, useState } from "react";

interface FileUploadBoxProps {
  label?: string;
  accept?: string;
  multiple?: boolean;
  required?: boolean;
  onFilesSelected: (files: File[]) => void;
}

export default function FileUploadBox({
  label = "Upload Files",
  accept = "*/*",
  multiple = true,
  required = false,
  onFilesSelected,
}: FileUploadBoxProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (files: FileList) => {
    const newFiles = Array.from(files);
    const finalFiles = multiple ? [...selectedFiles, ...newFiles] : [newFiles[0]];

    setSelectedFiles(finalFiles);
    onFilesSelected(finalFiles); // ✅ always send File[]
  };

  const removeFile = (index: number) => {
    const updated = selectedFiles.filter((_, i) => i !== index);
    setSelectedFiles(updated);
    onFilesSelected(updated);
  };

  return (
    <div className="mb-3">
      {label && (
        <label className="mb-1">
          {label} {required && <span className="text-danger">*</span>}
        </label>
      )}
      <div
        className={`border rounded p-4 text-center ${
          dragActive ? "bg-light border-primary" : "border-secondary"
        }`}
        style={{ cursor: "pointer", borderStyle: "dashed" }}
        onClick={() => inputRef.current?.click()}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          ref={inputRef}
          multiple={multiple}
          accept={accept}
          className="d-none"
          onChange={handleChange}
        />

        <div className="text-danger fs-2 mb-2">
          <i className="bi bi-file-earmark-arrow-up"></i>
        </div>
        <p className="mb-1">Drag & Drop {multiple ? "files" : "file"} from computer</p>
        <p className="mb-1">or</p>
        <button
          type="button"
          className="btn btn-outline-secondary btn-sm"
          onClick={(e) => {
            e.stopPropagation();
            inputRef.current?.click();
          }}
        >
          Choose {multiple ? "Files" : "File"}
        </button>
        <p className="text-muted small mt-2">
          {accept.includes("image")
            ? "Upload JPG, PNG (Max 5MB each)"
            : accept.includes("video")
            ? "Supports MP4, MOV (Max 10MB)"
            : accept.includes("pdf")
            ? "Upload PDF (Max 5MB)"
            : "Upload files"}
        </p>
      </div>

      {/* ✅ Preview thumbnails */}
      {selectedFiles.length > 0 && (
        <div className="mt-3 d-flex flex-wrap gap-3">
          {selectedFiles.map((file, index) => (
            <div key={index} className="position-relative">
              {file.type.startsWith("image/") ? (
                <img
                  src={URL.createObjectURL(file)}
                  alt="preview"
                  width={100}
                  height={100}
                  style={{ objectFit: "cover", borderRadius: "8px" }}
                />
              ) : (
                <div className="border rounded p-2 text-center" style={{ width: 100 }}>
                  <i className="bi bi-file-earmark fs-3"></i>
                  <p className="small text-truncate">{file.name}</p>
                </div>
              )}
              <button
                type="button"
                className="btn btn-sm btn-danger position-absolute top-0 end-0"
                onClick={() => removeFile(index)}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
