import { useEffect, useRef, useState } from "react";

const PhotoUpload = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [image, setImage] = useState(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [hasCamera, setHasCamera] = useState(true);
  const [stream, setStream] = useState(null);

  // Open Camera
  const startCamera = async () => {
    try {
      // Clear uploaded image if any
      setImage(null);

      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });

      setStream(mediaStream);
      setCameraOn(true);
    } catch (err) {
      console.error("Camera error:", err);
    }
  };

  useEffect(() => {
    if (cameraOn && videoRef.current && stream) {
      videoRef.current.srcObject = stream;
      videoRef.current.play();
    }
  }, [cameraOn, stream]);

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    setCameraOn(false);
  };

  // Capture Photo
  const capturePhoto = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    const photo = canvas.toDataURL("image/png");
    setImage(photo);

    stream.getTracks().forEach((track) => track.stop());
    setStream(null);
    setCameraOn(false);
  };

  // Upload from device
  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // STOP camera if running
    stopCamera();

    const reader = new FileReader();
    reader.onload = () => setImage(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md text-center">
        <h2 className="text-2xl font-bold mb-2">Upload Profile Photo</h2>
        <p className="text-gray-500 mb-4">
          Take a selfie or upload from your device
        </p>

        {!image && (
          <div className="space-y-4">
            {hasCamera && (
              <button
                onClick={startCamera}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 cursor-pointer"
              >
                📷 Use Camera
              </button>
            )}

            <label className="block w-full bg-gray-200 py-2 rounded-lg cursor-pointer hover:bg-gray-300">
              📁 Upload from Device
              <input
                type="file"
                accept="image/*"
                onChange={handleUpload}
                hidden
              />
            </label>
          </div>
        )}

        {/* Camera Preview */}
        {cameraOn && (
          <div className="mt-4">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-64 rounded-lg object-cover border"
            />

            <button
              onClick={capturePhoto}
              className="mt-3 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 cursor-pointer"
            >
              Capture
            </button>
          </div>
        )}

        {/* Image Preview */}
        {image && (
          <div className="mt-4">
            <img
              src={image}
              alt="Preview"
              className="w-40 h-40 rounded-full mx-auto object-cover border"
            />
            <button
              onClick={() => setImage(null)}
              className="mt-3 text-sm text-red-500 cursor-pointer hover:text-md hover:font-semibold transition-all duration-300 "
            >
              Retake / Change
            </button>
          </div>
        )}

        <canvas ref={canvasRef} className="hidden"></canvas>

        {image && (
          <button className="mt-6 w-full bg-indigo-600 text-white py-2 rounded-lg">
            Continue
          </button>
        )}
      </div>
    </div>
  );
};

export default PhotoUpload;
