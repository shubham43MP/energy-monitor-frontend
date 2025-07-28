import { useState } from 'react';
import SidebarLayout from '../components/layouts/SidebarLayout';
import { FiUploadCloud } from 'react-icons/fi';
import Papa from 'papaparse';
import { uploadTelemetryData } from '../services/deviceService';
import Button from '../components/Button/Button';
import type { TelemetryEntry } from '../types/types';
import { useParams } from 'react-router-dom';

export default function CreateTelemetry() {
  const [file, setFile] = useState<File | null>(null);
  const [entries, setEntries] = useState<TelemetryEntry[] | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { id } = useParams<{ id: string }>();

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
            const filtered = parsed.entries.filter(
              (entry: TelemetryEntry) => String(entry.deviceId) === id
            );
            setEntries(filtered);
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
              const filtered = results.data.filter(
                (entry) => String(entry.deviceId) === id
              );
              setEntries(filtered);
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
      if (response) {
        alert('Telemetry data sent successfully!');
        setFile(null);
        setEntries(null);
      } else {
        alert('Failed to send telemetry data.');
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('An error occurred while uploading data.');
    }
    setIsSubmitting(false);
  };

  return (
    <SidebarLayout>
      <div className="max-w-xl mx-auto mt-16 bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center gap-2 text-blue-600 mb-6">
          <FiUploadCloud className="text-3xl" />
          <h2 className="text-2xl font-bold">Upload Telemetry Data</h2>
        </div>

        <label
          htmlFor="file-upload"
          className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-blue-400 rounded-lg cursor-pointer bg-blue-50 hover:bg-blue-100 transition"
        >
          <FiUploadCloud className="text-4xl text-blue-600 mb-2" />
          <p className="text-sm text-blue-700 font-semibold">
            Click or drag file to upload
          </p>
          <p className="text-xs text-blue-500">Supported: .json, .csv</p>
          <input
            id="file-upload"
            type="file"
            accept=".json,.csv"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        {file && (
          <div className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded text-sm text-gray-700">
            <p>
              <strong>📄 File:</strong> {file.name}
            </p>
            <p>
              <strong>📦 Size:</strong> {(file.size / 1024).toFixed(2)} KB
            </p>
            <p>
              <strong>✅ Parsed Entries:</strong> {entries?.length ?? 0}
            </p>
          </div>
        )}
        <Button
          onClick={handleUpload}
          disabled={isSubmitting || !entries}
          className="mt-4"
        >
          {isSubmitting ? 'Uploading...' : 'Upload Telemetry Data'}
        </Button>
      </div>
    </SidebarLayout>
  );
}
