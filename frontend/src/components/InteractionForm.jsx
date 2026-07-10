import { useState, useEffect } from "react";
import dayjs from "dayjs";
import api from "../api/api";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";

import MaterialsDialog from "./MaterialsDialog";
import SamplesDialog from "./SamplesDialog";

import {
  Card,
  CardContent,
  Typography,
  Grid,
  TextField,
  MenuItem,
  Button,
  RadioGroup,
  Radio,
  FormControlLabel,
  Divider,
  Box,
  Autocomplete,
  Snackbar,
  Alert,
} from "@mui/material";

export default function InteractionForm({
  onSave,
  editingData,
  aiData,
})  {

  const [date, setDate] = useState(dayjs());
  const [time, setTime] = useState(dayjs());

  const [hcpName, setHcpName] = useState("");
  const [interactionType, setInteractionType] = useState("Meeting");
  const [attendees, setAttendees] = useState("");
  const [topics, setTopics] = useState("");
  const [outcomes, setOutcomes] = useState("");
  const [followUp, setFollowUp] = useState("");
  const [sentiment, setSentiment] = useState("Positive");

  const [materialDialogOpen, setMaterialDialogOpen] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState("");
  const [sampleDialogOpen, setSampleDialogOpen] = useState(false);
  const [selectedSample, setSelectedSample] = useState("");
  const hcpList = [
  "Dr. John Smith",
  "Dr. Priya Sharma",
  "Dr. David Wilson",
  "Dr. Anitha Kumar",
  "Dr. Rahul Patel",
];
const [snackbarOpen, setSnackbarOpen] = useState(false);
useEffect(() => {
  if (editingData) {
    setHcpName(editingData.hcp_name || editingData.hcp || "");
    setInteractionType(editingData.interaction_type || editingData.type || "Meeting");

    if (editingData.interaction_date) {
      setDate(dayjs(editingData.interaction_date));
    }

    if (editingData.interaction_time) {
      setTime(dayjs(editingData.interaction_time, "HH:mm:ss"));
    }

    setAttendees(
      Array.isArray(editingData.attendees)
        ? editingData.attendees.join(", ")
        : editingData.attendees || ""
    );

    setTopics(
      Array.isArray(editingData.topics_discussed)
        ? editingData.topics_discussed.join(", ")
        : editingData.topics || ""
    );

    setSelectedMaterial(
      Array.isArray(editingData.materials_shared)
        ? editingData.materials_shared.join(", ")
        : editingData.material || ""
    );

    setSelectedSample(
      Array.isArray(editingData.samples_distributed)
        ? editingData.samples_distributed.join(", ")
        : editingData.sample || ""
    );

    setOutcomes(
      Array.isArray(editingData.outcomes)
        ? editingData.outcomes.join(", ")
        : editingData.outcomes || ""
    );

    setFollowUp(
      Array.isArray(editingData.followup_actions)
        ? editingData.followup_actions.join(", ")
        : editingData.followUp || ""
    );

    setSentiment(editingData.sentiment || "Positive");
  }

  if (aiData) {
    setHcpName(aiData.hcp_name || "");
    setInteractionType(aiData.interaction_type || "Meeting");

    setAttendees(
      Array.isArray(aiData.attendees)
        ? aiData.attendees.join(", ")
        : ""
    );

    setTopics(
      Array.isArray(aiData.topics_discussed)
        ? aiData.topics_discussed.join(", ")
        : ""
    );

    setSelectedMaterial(
      Array.isArray(aiData.materials_shared)
        ? aiData.materials_shared.join(", ")
        : ""
    );

    setSelectedSample(
  Array.isArray(aiData.samples_distributed)
    ? aiData.samples_distributed
        .map((sample) =>
          typeof sample === "object"
            ? `${sample.name} (${sample.dosage})`
            : sample
        )
        .join(", ")
    : ""
);

    setOutcomes(
      Array.isArray(aiData.outcomes)
        ? aiData.outcomes.join(", ")
        : ""
    );

    setFollowUp(
      Array.isArray(aiData.followup_actions)
        ? aiData.followup_actions.join(", ")
        : ""
    );

    setSentiment(aiData.sentiment || "Positive");
  }
}, [editingData, aiData]);

  return (
    <Card
      elevation={3}
      sx={{
        borderRadius: 2,
        height: "100%",
      }}
    >
      <CardContent sx={{ p: 3 }}>

        <Typography
          variant="h4"
          align="center"
          fontWeight="bold"
          gutterBottom
        >
          Interaction Details
        </Typography>

        <Grid container spacing={3}>

          {/* HCP Name */}
          <Grid size={{ xs: 12 }}>
            <Autocomplete
  options={hcpList}
  value={hcpName}
  onChange={(event, newValue) => {
    setHcpName(newValue || "");
  }}
  freeSolo
  renderInput={(params) => (
    <TextField
      {...params}
      label="HCP Name"
      fullWidth
    />
  )}
/>
          </Grid>

          {/* Interaction Type */}
          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              select
              fullWidth
              label="Interaction Type"
              value={interactionType}
              onChange={(e) => setInteractionType(e.target.value)}
            >
              <MenuItem value="Meeting">Meeting</MenuItem>
              <MenuItem value="Call">Call</MenuItem>
              <MenuItem value="Email">Email</MenuItem>
            </TextField>
          </Grid>

          {/* Date */}
          <Grid size={{ xs: 12, md: 4 }}>
            <DatePicker
              label="Date"
              format="DD/MM/YYYY"
              value={date}
              onChange={(newValue) => setDate(newValue)}
              slotProps={{
                textField: {
                  fullWidth: true,
                },
              }}
            />
          </Grid>

          {/* Time */}
<Grid size={{ xs: 12, md: 4 }}>
  <TimePicker
    label="Time"
    value={time}
    onChange={(newValue) => setTime(newValue)}
    slotProps={{
      textField: {
        fullWidth: true,
      },
    }}
  />
</Grid>
{/* Attendees */}
<Grid size={{ xs: 12 }}>
  <TextField
    fullWidth
    label="Attendees"
    placeholder="Enter attendees..."
    value={attendees}
    onChange={(e) => setAttendees(e.target.value)}
  />
</Grid>
          {/* Topics Discussed */}
          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Topics Discussed"
              placeholder="Enter discussion points..."
              value={topics}
              onChange={(e) => setTopics(e.target.value)}
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Divider />
          </Grid>

          {/* Materials Shared */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography fontWeight="bold" sx={{ mb: 1 }}>
              Materials Shared
            </Typography>

            <Button
              variant="outlined"
              fullWidth
              onClick={() => setMaterialDialogOpen(true)}
            >
              Search / Add
            </Button>

            {selectedMaterial && (
              <Typography
                sx={{
                  mt: 1,
                  color: "success.main",
                  fontWeight: "bold",
                }}
              >
                Selected: {selectedMaterial}
              </Typography>
            )}
          </Grid>

          {/* Samples Distributed */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography fontWeight="bold" sx={{ mb: 1 }}>
              Samples Distributed
            </Typography>

            <>
  <Button
    variant="outlined"
    fullWidth
    onClick={() => setSampleDialogOpen(true)}
  >
    Add Sample
  </Button>

  {selectedSample && (
    <Typography
      sx={{
        mt: 1,
        color: "primary.main",
        fontWeight: "bold",
      }}
    >
      Selected: {selectedSample}
    </Typography>
  )}
</>
          </Grid>

          {/* HCP Sentiment */}
          <Grid size={{ xs: 12 }}>
            <Typography fontWeight="bold" sx={{ mb: 1 }}>
              HCP Sentiment
            </Typography>

            <RadioGroup
              row
              value={sentiment}
              onChange={(e) => setSentiment(e.target.value)}
            >
              <FormControlLabel
                value="Positive"
                control={<Radio />}
                label="Positive"
              />

              <FormControlLabel
                value="Neutral"
                control={<Radio />}
                label="Neutral"
              />

              <FormControlLabel
                value="Negative"
                control={<Radio />}
                label="Negative"
              />
            </RadioGroup>
          </Grid>

          {/* Outcomes */}
          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Outcomes"
              placeholder="Enter outcomes..."
              value={outcomes}
              onChange={(e) => setOutcomes(e.target.value)}
            />
          </Grid>

          {/* Follow-up Actions */}
          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Follow-up Actions"
              placeholder="Enter follow-up actions..."
              value={followUp}
              onChange={(e) => setFollowUp(e.target.value)}
            />
          </Grid>
                    {/* Save Button */}
<Grid size={{ xs: 12 }}>
  <Box
    sx={{
      display: "flex",
      justifyContent: "flex-end",
    }}
  >
    <Button
      variant="contained"
      size="large"
      onClick={async () => {
        if (!hcpName.trim()) {
          alert("Please enter HCP Name");
          return;
        }

        try {
          await api.post("/interactions", {
            hcp_name: hcpName,
            interaction_type: interactionType,
            interaction_date: date.format("YYYY-MM-DD"),
            interaction_time: time.format("HH:mm:ss"),
            attendees: attendees,
            topics_discussed: topics,
            materials_shared: selectedMaterial,
            samples_distributed: selectedSample,
            sentiment: sentiment,
            outcomes: outcomes,
            followup_actions: followUp,
          });

          onSave({
            hcp: hcpName,
            type: interactionType,
            date: date.format("DD/MM/YYYY"),
            time: time.format("HH:mm"),
            attendees,
            topics,
            material: selectedMaterial,
            sample: selectedSample,
            outcomes,
            followUp,
            sentiment,
          });

          setHcpName("");
          setInteractionType("Meeting");
          setDate(dayjs());
          setTime(dayjs());
          setAttendees("");
          setTopics("");
          setSelectedMaterial("");
          setSelectedSample("");
          setOutcomes("");
          setFollowUp("");
          setSentiment("Positive");
          setSnackbarOpen(true);

        } catch (error) {
          console.error(error);
          alert("Failed to save interaction.");
        }
      }}
    >
      {editingData ? "Update Interaction" : "Save Interaction"}
    </Button>
  </Box>
</Grid>
</Grid>

</CardContent>

<MaterialsDialog
  open={materialDialogOpen}
  onClose={() => setMaterialDialogOpen(false)}
  onSelect={(item) => setSelectedMaterial(item)}
/>

<SamplesDialog
  open={sampleDialogOpen}
  onClose={() => setSampleDialogOpen(false)}
  onSelect={(item) => setSelectedSample(item)}
/>

<Snackbar
  open={snackbarOpen}
  autoHideDuration={3000}
  onClose={() => setSnackbarOpen(false)}
  anchorOrigin={{
    vertical: "top",
    horizontal: "right",
  }}
>
  <Alert
    severity="success"
    onClose={() => setSnackbarOpen(false)}
  >
    Interaction saved successfully!
  </Alert>
</Snackbar>

    </Card>
  );
}