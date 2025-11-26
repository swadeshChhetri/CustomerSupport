import { useEffect, useState } from "react";
import {
  fetchUserProfile,
  updateUserProfile,
  type UserProfile,
} from "../../api/settingsApi";

export default function ProfileSettingsPage() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const data = await fetchUserProfile();
    setUser(data);
  }

  async function save() {
    if (!user) return;
    setSaving(true);
    await updateUserProfile({ name: user.name });
    setSaving(false);
  }

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">My Profile</h1>

      <div className="bg-white p-6 shadow rounded space-y-6">
        <div>
          <label className="font-medium">Name</label>
          <input
            value={user.name}
            onChange={(e) => setUser({ ...user, name: e.target.value })}
            className="w-full border p-2 rounded mt-1"
          />
        </div>

        <div>
          <label className="font-medium">Email</label>
          <input
            disabled
            value={user.email}
            className="w-full border p-2 rounded mt-1 bg-gray-100"
          />
        </div>

        <button
          onClick={save}
          disabled={saving}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {saving ? "Saving..." : "Save"}
        </button>
      </div>
    </div>
  );
}
