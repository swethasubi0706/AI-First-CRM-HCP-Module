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

const materials = [
  "Product Brochure",
  "Clinical Study",
  "Safety Guide",
  "Dosage Card",
  "Product Leaflet",
];

export default function MaterialsDialog({
  open,
  onClose,
  onSelect,
}) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>Select Material</DialogTitle>

      <DialogContent>
        <List>
          {materials.map((item) => (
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