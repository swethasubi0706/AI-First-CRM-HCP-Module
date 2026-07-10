import { useState, useEffect } from "react";
import api from "../api/api";
import { Box, Grid } from "@mui/material";

import InteractionForm from "../components/InteractionForm";
import AIChat from "../components/AIChat";
import InteractionTable from "../components/InteractionTable";

export default function Dashboard() {
  const [interactions, setInteractions] = useState([]);
const [editingIndex, setEditingIndex] = useState(null);
const [aiData, setAiData] = useState(null);
useEffect(() => {
  loadInteractions();
}, []);

const loadInteractions = async () => {
  try {
    const response = await api.get("/interactions");
    setInteractions(response.data);
  } catch (error) {
    console.error("Failed to load interactions", error);
  }
};
 const addInteraction = async () => {
  await loadInteractions();

  if (editingIndex !== null) {
    setEditingIndex(null);
  }
};
const deleteInteraction = async (index) => {
  try {
    const id = interactions[index].id;

    await api.delete(`/interactions/${id}`);

    await loadInteractions();

    if (editingIndex === index) {
      setEditingIndex(null);
    }
  } catch (error) {
    console.error("Delete failed", error);
  }
};

  return (
    <Box sx={{ p: 3, bgcolor: "#f4f6f8", minHeight: "100vh" }}>
      <Grid container spacing={3}>

        <Grid size={{ xs: 12, md: 8 }}>
         <InteractionForm
  onSave={addInteraction}
  editingData={
    editingIndex !== null
      ? interactions[editingIndex]
      : null
  }
  aiData={aiData}
/>

        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
         <AIChat onDataExtracted={setAiData} />
        </Grid>

        <Grid size={12}>
          <InteractionTable
  interactions={interactions}
  onEdit={(index) => setEditingIndex(index)}
  onDelete={deleteInteraction}
/>
        </Grid>

      </Grid>
    </Box>
  );
}