import { useState } from "react";
import { uploadDocument } from "../../api/kbApi";
import { useNavigate } from "react-router-dom";

export default function DocumentUploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [category, setCategory] = useState("General");
  const [uploading, setUploading] = useState(false);

  const navigate = useNavigate();

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    await uploadDocument(file, category);
    setUploading(false);
    navigate("/dashboard/knowledge");
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Upload Document</h1>

      <div className="bg-white p-6 shadow rounded-lg max-w-lg">
        <div className="mb-4">
          <label className="block mb-1 text-sm">Document file</label>
          <input
            type="file"
            accept=".pdf,.txt,.docx"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="border p-2 rounded w-full"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 text-sm">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border p-2 rounded w-full"
          >
            <option>General</option>
            <option>Policies</option>
            <option>Guides</option>
            <option>Billing</option>
          </select>
        </div>

        <button
          disabled={!file || uploading}
          onClick={handleUpload}
          className="bg-blue-600 text-white px-4 py-2 rounded-md disabled:opacity-60"
        >
          {uploading ? "Uploading..." : "Upload"}
        </button>
      </div>
    </div>
  );
}
