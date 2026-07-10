import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";

const samples = [
  "Sample A (10 mg)",
  "Sample B (20 mg)",
  "Sample C (50 mg)",
  "Sample D (100 mg)",
];

export default function SamplesDialog({
  open,
  onClose,
  onSelect,
}) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>Select Sample</DialogTitle>

      <DialogContent>
        <List>
          {samples.map((item) => (
            <ListItem key={item} disablePadding>
              <ListItemButton
                onClick={() => {
                  onSelect(item);
                  onClose();
                }}
              >
                <ListItemText primary={item} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}