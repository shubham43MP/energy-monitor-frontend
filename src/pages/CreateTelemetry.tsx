import { useState } from 'react';
import SidebarLayout from '../components/layouts/SidebarLayout';
import { FiUploadCloud } from 'react-icons/fi';
import Papa from 'papaparse';
import { uploadTelemetryData } from '../services/deviceService';

export type TelemetryEntry = {
  deviceId: number;
  energyWatts: number;
  timestamp: string;
};

export default function CreateTelemetry() {
  const [file, setFile] = useState<File | null>(null);
  const [entries, setEntries] = useState<TelemetryEntry[] | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    setFile(selectedFile);

    const reader = new FileReader();

    reader.onload = (event) => {
      const content = event.target?.result;
      if (!content) return;

      try {
        if (selectedFile.type === 'application/json') {
          const parsed = JSON.parse(content as string);
          if (parsed.entries) {
            setEntries(parsed.entries);
          } else {
            alert('Invalid JSON format: "entries" array not found.');
          }
        } else if (
          selectedFile.type === 'text/csv' ||
          selectedFile.name.endsWith('.csv')
        ) {
          Papa.parse<TelemetryEntry>(content as string, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
              setEntries(results.data);
            },
          });
        } else {
          alert('Unsupported file type. Use .json or .csv.');
        }
      } catch (error) {
        console.error('Parsing error:', error);
        alert('Failed to parse the file.');
      }
    };

    reader.readAsText(selectedFile);
  };

  const handleUpload = async () => {
    if (!entries || entries.length === 0) {
      alert('No data to upload.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await uploadTelemetryData(entries);
      if (response.ok) {
        alert('Telemetry data sent successfully!');
        setFile(null);
        setEntries(null);
      } else {
        alert('Failed to send telemetry data.');
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('An error occurred while uploading data.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SidebarLayout>
      <div className="max-w-xl mx-auto mt-16 bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center gap-2 text-blue-600 mb-6">
          <FiUploadCloud className="text-3xl" />
          <h2 className="text-2xl font-bold">Upload Telemetry Data</h2>
        </div>

        <input
          type="file"
          accept=".json,.csv"
          onChange={handleFileChange}
          className="mb-4 block w-full"
        />

        {file && (
          <div className="text-sm text-gray-700 mb-4">
            <p>
              <strong>File:</strong> {file.name}
            </p>
            <p>
              <strong>Size:</strong> {(file.size / 1024).toFixed(2)} KB
            </p>
            <p>
              <strong>Parsed Entries:</strong> {entries?.length ?? 0}
            </p>
          </div>
        )}

        <button
          onClick={handleUpload}
          disabled={isSubmitting || !entries}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Uploading...' : 'Upload Telemetry Data'}
        </button>
      </div>
    </SidebarLayout>
  );
}
