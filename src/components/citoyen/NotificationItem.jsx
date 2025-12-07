import {
  ListItem,
  ListItemText,
  Divider,
  Chip,
  Box,
  Typography
} from "@mui/material";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import MarkEmailReadIcon from "@mui/icons-material/MarkEmailRead";

export default function NotificationItem({ notif }) {
  return (
    <>
      <ListItem
        sx={{
          bgcolor: notif.lu ? "transparent" : "#e3f2fd",
          borderRadius: 2,
          mb: 1,
          transition: "0.3s",
          "&:hover": {
            bgcolor: "#bbdefb"
          }
        }}
      >
        <Box sx={{ mr: 2 }}>
          {notif.lu ? (
            <MarkEmailReadIcon color="action" />
          ) : (
            <NotificationsActiveIcon color="primary" />
          )}
        </Box>

        <ListItemText
          primary={
            <Typography fontWeight="bold">
              {notif.titre}
            </Typography>
          }
          secondary={
            <>
              <Typography variant="body2" color="text.secondary">
                {notif.message}
              </Typography>
              <Typography variant="caption" color="gray">
                {new Date(notif.dateEnvoi).toLocaleString()}
              </Typography>
            </>
          }
        />

        {!notif.lu && (
          <Chip
            label="Nouveau"
            color="primary"
            size="small"
          />
        )}
      </ListItem>
      <Divider />
    </>
  );
}
