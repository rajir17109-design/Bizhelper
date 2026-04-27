import { useEffect, useState } from "react";
import { getRequests, createRequest, deleteRequest } from "./services/api";
import { motion, AnimatePresence } from "framer-motion";

function App() {
  const [requests, setRequests] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const fetchData = async () => {
    const res = await getRequests();
    setRequests(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async () => {
    if (!title) return;
    await createRequest({ title, description });
    setTitle("");
    setDescription("");
    fetchData();
  };

  const handleDelete = async (id: number) => {
    await deleteRequest(id);
    fetchData();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #667eea, #764ba2)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "20px",
        color: "white",
        fontFamily: "sans-serif",
      }}
    >
      {/* TITLE */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        BizHelper Pro 
      </motion.h1>

      {/* FORM */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          background: "rgba(255,255,255,0.1)",
          padding: "20px",
          borderRadius: "12px",
          marginBottom: "20px",
        }}
      >
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            width: "300px",
            padding: "12px",
            margin: "10px 0",
            borderRadius: "8px",
            border: "none",
            fontSize: "16px",
          }}
        />

        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{
            width: "300px",
            padding: "12px",
            margin: "10px 0",
            borderRadius: "8px",
            border: "none",
            fontSize: "16px",
          }}
        />

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSubmit}
          style={{
            padding: "12px 20px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "none",
            background: "#ffffff",
            color: "#333",
            cursor: "pointer",
            marginTop: "10px",
          }}
        >
          Add Request
        </motion.button>
      </motion.div>

      {/* EMPTY STATE */}
      {requests.length === 0 && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          No requests yet 
        </motion.p>
      )}

      {/* LIST */}
      <AnimatePresence>
        {requests.map((req) => (
          <motion.div
            key={req.id}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            style={{
              width: "320px",
              background: "rgba(255,255,255,0.15)",
              padding: "15px",
              margin: "10px",
              borderRadius: "10px",
              backdropFilter: "blur(10px)",
            }}
          >
            <h3>{req.title}</h3>
            <p>{req.description}</p>
            <p>Status: {req.status}</p>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleDelete(req.id)}
              style={{
                marginTop: "10px",
                padding: "8px 12px",
                borderRadius: "6px",
                border: "none",
                background: "#ff4d4d",
                color: "white",
                cursor: "pointer",
              }}
            >
              Delete
            </motion.button>
          </motion.div>
        ))}
      </AnimatePresence>
      
    </div>
  );
}

export default App;