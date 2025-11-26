import { useEffect, useState } from "react";
import {
  fetchOrgSettings,
  updateOrgSettings,
  type OrgSettings,
} from "../../api/settingsApi";

export default function GeneralSettingsPage() {
  const [org, setOrg] = useState<OrgSettings | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const data = await fetchOrgSettings();
    setOrg(data);
  }

  async function save() {
    if (!org) return;
    setSaving(true);
    await updateOrgSettings(org);
    setSaving(false);
  }

  if (!org) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Organization Settings</h1>

      <div className="bg-white p-6 shadow rounded space-y-6">
        {/* Org Name */}
        <div>
          <label className="font-medium">Organization Name</label>
          <input
            value={org.name}
            onChange={(e) => setOrg({ ...org, name: e.target.value })}
            className="w-full border p-2 rounded mt-1"
          />
        </div>

        {/* Timezone */}
        <div>
          <label className="font-medium">Timezone</label>
          <select
            className="w-full border p-2 rounded mt-1"
            value={org.timezone}
            onChange={(e) => setOrg({ ...org, timezone: e.target.value })}
          >
            <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
            <option value="UTC">UTC</option>
            <option value="America/New_York">New York</option>
            <option value="Europe/London">London</option>
          </select>
        </div>

        {/* Logo Upload */}
        <div>
          <label className="font-medium">Brand Logo</label>
          <input
            type="file"
            className="mt-2"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;

              const url = URL.createObjectURL(file);
              setOrg({ ...org, logoUrl: url });
            }}
          />

          {org.logoUrl && (
            <img
              src={org.logoUrl}
              alt="Logo"
              className="h-16 mt-3 border rounded"
            />
          )}
        </div>

        <button
          onClick={save}
          disabled={saving}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
}
