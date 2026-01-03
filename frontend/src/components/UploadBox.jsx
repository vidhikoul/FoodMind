export default function UploadBox({ setResponse }) {
    const analyze = async () => {
      const res = await fetch("http://localhost:5000/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userInput: "protein bar after gym"
        })
      });
  
      const data = await res.json();
      setResponse(data);
    };
  
    return (
      <button
        onClick={analyze}
        className="bg-green-500 px-6 py-3 rounded-xl"
      >
        Analyze Food
      </button>
    );
  }
  