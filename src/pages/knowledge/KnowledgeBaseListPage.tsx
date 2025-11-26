import { useEffect, useState } from "react";
import { fetchDocuments, deleteDocument, type KBDocument } from "../../api/kbApi";
import { Trash2, FileText, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function KnowledgeBaseListPage() {
  const [docs, setDocs] = useState<KBDocument[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    setLoading(true);
    const data = await fetchDocuments();
    setDocs(data);
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    await deleteDocument(id);
    load();
  };

  if (loading)
    return <p className="text-center mt-10 text-gray-500">Loading documents...</p>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Knowledge Base</h1>

        <Link
          to="/dashboard/knowledge/upload"
          className="bg-blue-600 text-white px-4 py-2 rounded-md"
        >
          Upload Document
        </Link>
      </div>

      <div className="bg-white shadow rounded-lg p-4">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b text-gray-600 text-sm">
              <th className="py-2">Title</th>
              <th>Category</th>
              <th>Type</th>
              <th>Size</th>
              <th>Status</th>
              <th>Uploaded</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {docs.map((doc) => (
              <tr key={doc.id} className="border-b text-sm">
                <td className="py-3 flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  {doc.title}
                </td>
                <td>{doc.category}</td>
                <td>{doc.fileType.toUpperCase()}</td>
                <td>{doc.sizeKB} KB</td>
                <td>
                  {doc.status === "processing" ? (
                    <span className="flex items-center gap-1 text-yellow-600">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Processing
                    </span>
                  ) : doc.status === "ready" ? (
                    <span className="text-green-600">Ready</span>
                  ) : (
                    <span className="text-red-600">Error</span>
                  )}
                </td>
                <td>{new Date(doc.uploadedAt).toLocaleString()}</td>

                <td>
                  <button
                    onClick={() => handleDelete(doc.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {docs.length === 0 && (
          <p className="text-center py-10 text-gray-500">No documents uploaded yet.</p>
        )}
      </div>
    </div>
  );
}
