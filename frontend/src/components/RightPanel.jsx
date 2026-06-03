import { useEffect, useState } from "react";
import UploadDocument from "./UploadDocument";
import { getDocuments } from "../services/documentService";

export default function RightPanel() {

  const [documents, setDocuments] =
    useState([]);

  useEffect(() => {

    loadDocuments();

  }, []);

  const loadDocuments = async () => {

    try {

      const docs =
        await getDocuments();

      setDocuments(docs);

    } catch (error) {

      console.error(error);

    }

  };

  return (

    <div className="w-80 bg-[#081126] border-l border-blue-900 p-5">

      <div className="flex justify-between mb-5">

        <h2 className="font-bold">
          System Status
        </h2>

        <span className="bg-green-600 px-3 py-1 rounded-full text-sm">
          Online
        </span>

      </div>

      <div className="space-y-4">

        <div className="bg-[#0E1A3D] p-5 rounded-2xl">
          📄 Documents Indexed
          <div className="text-3xl font-bold mt-2">
            {documents.length}
          </div>
        </div>

        <div className="bg-[#0E1A3D] p-5 rounded-2xl">
          💬 Queries Answered
          <div className="text-3xl font-bold mt-2">
            532
          </div>
        </div>

        <div className="bg-[#0E1A3D] p-5 rounded-2xl">
          🎯 Accuracy
          <div className="text-3xl font-bold mt-2">
            98.6%
          </div>
        </div>

        <UploadDocument
  onUploadSuccess={loadDocuments}
/>

        <div className="bg-[#0E1A3D] p-5 rounded-2xl">

          <h3 className="font-bold mb-3">
            📂 Uploaded Documents
          </h3>

          <div className="space-y-2">

            {documents.map(
              (doc, index) => (

                <div
                  key={index}
                  className="text-sm text-gray-300"
                >
                  📄 {doc}
                </div>

              )
            )}

          </div>

        </div>

      </div>

    </div>

  );

}