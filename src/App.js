import React, { useState, useEffect } from "react";

export default function App() {
  const habits = [
    "Warm water / lemon water",
    "Breakfast: oats + seeds + fruits",
    "Morning tea / nuts",
    "Lunch: chapati OR rice + protein + salad",
    "Sunscreen applied / UV protection",
    "Evening herbal tea / healthy snack",
    "Dinner: lighter meal + veg/protein",
    "Night routine: cleanse + moisturizer + herbal milk",
    "Exercise / yoga / meditation",
    "Hydration check",
  ];

  const today = new Date().toISOString().split("T")[0];
  const [date, setDate] = useState(today);
  const [data, setData] = useState({});
  const [checked, setChecked] = useState(Array(habits.length).fill(false));
  const [photo, setPhoto] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("trackerData")) || {};
    setData(saved);
    if (saved[date]) {
      setChecked(saved[date].checked);
      setPhoto(saved[date].photo || null);
    } else {
      setChecked(Array(habits.length).fill(false));
      setPhoto(null);
    }
  }, [date]);

  const saveData = (newChecked, newPhoto) => {
    const saved = JSON.parse(localStorage.getItem("trackerData")) || {};
    saved[date] = { checked: newChecked, photo: newPhoto };
    localStorage.setItem("trackerData", JSON.stringify(saved));
    setData(saved);
  };

  const toggleCheck = (index) => {
    const newChecked = [...checked];
    newChecked[index] = !newChecked[index];
    setChecked(newChecked);
    saveData(newChecked, photo);
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setPhoto(reader.result);
        saveData(checked, reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDateChange = (e) => setDate(e.target.value);

  const resetDay = () => {
    setChecked(Array(habits.length).fill(false));
    setPhoto(null);
    saveData(Array(habits.length).fill(false), null);
  };

  return (
    <div className="min-h-screen bg-base-200 p-6">
      <div className="max-w-lg mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">🌿 LPP Daily Tracker</h1>

        {/* Date Selector */}
        <div className="form-control mb-6">
          <label className="label">
            <span className="label-text font-medium">Select Date</span>
          </label>
          <input type="date" value={date} onChange={handleDateChange} className="input input-bordered" />
        </div>

        {/* Habit Checklist */}
        <div className="mb-6 card bg-base-100 shadow-lg p-4">
          <h2 className="text-xl font-semibold mb-3">Daily Habits</h2>
          {habits.map((habit, idx) => (
            <label key={idx} className="flex items-center space-x-3 mb-2 cursor-pointer">
              <input type="checkbox" className="checkbox checkbox-primary" checked={checked[idx]} onChange={() => toggleCheck(idx)} />
              <span>{habit}</span>
            </label>
          ))}
        </div>

        {/* Photo Upload */}
        <div className="mb-6 card bg-base-100 shadow-lg p-4">
          <h2 className="text-xl font-semibold mb-3">Upload Your Smile Photo</h2>
          <input type="file" accept="image/*" onChange={handlePhotoUpload} className="file-input file-input-bordered w-full" />
          {photo && (
            <div className="mt-4 flex justify-center">
              <img src={photo} alt="Smile" className="w-32 h-32 object-cover rounded-full border-2 border-primary" />
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex justify-between mb-6">
          <button className="btn btn-outline btn-secondary" onClick={resetDay}>
            Reset Day
          </button>
          <span className="font-medium pt-2">
            ✅ {checked.filter(Boolean).length}/{habits.length} Completed
          </span>
        </div>

        {/* Past Days Summary */}
        <div className="card bg-base-100 shadow-lg p-4">
          <h2 className="text-xl font-semibold mb-3">Past Days</h2>
          <div className="overflow-y-auto max-h-48">
            {Object.keys(data)
              .sort((a, b) => (a < b ? 1 : -1))
              .map((d) => (
                <div key={d} className="flex justify-between items-center p-2 border-b border-base-300">
                  <span>{d}</span>
                  <span>
                    ✅ {data[d].checked.filter(Boolean).length}/{habits.length}
                  </span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
