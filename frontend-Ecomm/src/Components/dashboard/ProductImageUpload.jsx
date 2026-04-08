import { useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";


function ProductImageUpload({ onInputImagesChange }) {
  const [files, setFiles] = useState([]);

  const onDrop = (acceptedFiles) => {
    // console.log(acceptedFiles)
    if (files.length + acceptedFiles.length > 5) {
      alert("You can only upload a maximum of 5 images.");
      return;
    }

    // console.log(acceptedFiles)
    setFiles((prev) => [
      ...prev,
      ...acceptedFiles.map((file) =>
        Object.assign(file, {
          preview: URL.createObjectURL(file),
        })
      ),
    ]);
  };


  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    multiple: true,
    maxFiles: 5, // extra safety
  });

  // remove image
  const removeImage = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  useEffect(() => {
    if (onInputImagesChange) {
      onInputImagesChange(files);
    }
  }, [files, onInputImagesChange]);

  // console.log("image file",files)
  return (
    <div className="border rounded-md p-4">
      <h2 className="text-lg font-semibold mb-3">Product Images</h2>

      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-md p-8 flex flex-col items-center justify-center cursor-pointer transition ${isDragActive ? "border-blue-400 bg-blue-50" : "border-gray-300"
          }`}
      >
        <input {...getInputProps()} />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-10 text-gray-400 mb-2"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1M12 12V4m0 0L8 8m4-4l4 4"
          />
        </svg>
        <p className="text-sm text-gray-500">
          Drag & drop up to <span className="font-semibold">5 images</span>, or{" "}
          <span className="text-red-500 underline">browse</span>
        </p>
      </div>

      {/* Preview */}
      {files.length > 0 && (
        <div className="mt-4 grid grid-cols-3 gap-4">
          {files.map((file, index) => (
            <div key={index} className="relative group">
              <img
                src={file.preview}
                alt="preview"
                className="w-full h-28 object-cover rounded-md border"
              />
              {/* Remove button */}
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute top-1 right-1 bg-black/60 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductImageUpload;