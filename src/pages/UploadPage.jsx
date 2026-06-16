import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useGeolocation } from "../hooks/useGeolocation";

function UploadPage() {
  // State for storing the temporary image preview URL
  const [imagePreview, setImagePreview] = useState(null);
  // State for storing the user's typed description
  const [description, setDescription] = useState("");
  
  // Bringing in our custom hook for GPS coordinates
  const { location, error, loading, getLocation } = useGeolocation();
  
  // Tool to navigate the user to different pages programmatically
  const navigate = useNavigate();

  // Triggered the moment a user selects a file from their computer
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Create a temporary local URL to show the image on the screen instantly
      const imageUrl = URL.createObjectURL(file);
      setImagePreview(imageUrl);
    }
  };

  // Triggered when the user clicks the final "Analyze & Submit" button
  const handleSubmit = (e) => {
    e.preventDefault(); // Stop the browser from reloading the page
    
    // Validation check: Make sure they actually uploaded a picture
    if (!imagePreview) {
      alert("Please upload an image of the road damage.");
      return;
    }

    // This is the "Fake" data packet we will eventually send to the backend
    const reportData = {
      image: imagePreview,
      description: description,
      coordinates: location,
      timestamp: new Date().toISOString()
    };
    
    console.log("Submitting to ML Backend...", reportData);
    alert("Report Submitted Successfully! (Fake ML Detection Triggered)");
    
    // Teleport the user to the dashboard to see their new report
    navigate("/dashboard");
  };

  return (
    <div className="max-w-2xl mx-auto p-6 mt-8 bg-white rounded-lg shadow-md">
      <h2 className="text-3xl font-bold mb-6 border-b pb-2">Report Road Damage</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Step 1: Image Upload Section */}
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:bg-gray-50 transition-colors">
          <input 
            type="file" 
            accept="image/*" 
            onChange={handleImageChange}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 mb-4"
          />
          
          {/* If there is an image, show it. Otherwise, show instructions. */}
          {imagePreview ? (
            <img src={imagePreview} alt="Damage Preview" className="max-h-64 mx-auto rounded shadow" />
          ) : (
            <p className="text-gray-500 text-sm">Upload a clear picture of the pothole or crack.</p>
          )}
        </div>

        {/* Step 2: Location Tagging Section */}
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <h3 className="font-semibold mb-2">GPS Coordinates (Required)</h3>
          
          <button 
            type="button" 
            onClick={getLocation}
            className="bg-slate-700 text-white px-4 py-2 rounded hover:bg-slate-800 transition-colors text-sm"
          >
            {loading ? "Locating..." : "📍 Tag My Current Location"}
          </button>
          
          {/* If we successfully got coordinates, display them in a green box */}
          {location && (
            <div className="mt-3 text-sm text-green-700 bg-green-100 p-2 rounded inline-block">
              Coordinates Locked: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
            </div>
          )}
          {/* If the user denied GPS permissions, show an error */}
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        </div>

        {/* Step 3: Optional Description Section */}
        <div>
          <label className="block text-gray-700 font-semibold mb-1">Severity / Comments (Optional)</label>
          <textarea 
            rows="3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g., Massive pothole covering half the lane..."
            className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
        </div>

        {/* Final Submit Button */}
        <button 
          type="submit" 
          className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
        >
          Analyze & Submit Report
        </button>
      </form>
    </div>
  );
}

export default UploadPage;
