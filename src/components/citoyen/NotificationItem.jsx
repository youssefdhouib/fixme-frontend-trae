import { 
  ListItem, ListItemText, Divider, Chip, Box, Typography, Stack, IconButton 
} from "@mui/material";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import MarkEmailReadIcon from "@mui/icons-material/MarkEmailRead";
import VisibilityIcon from "@mui/icons-material/Visibility";

export default function NotificationItem({ notif, onPreview, onMarkAsRead }) {
  return (
    <>
      <ListItem
        sx={{
          bgcolor: notif.lu ? "transparent" : "rgba(10, 61, 98, 0.04)",
          px: 3,
          py: 2.5,
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          "&:hover": {
            bgcolor: notif.lu ? "rgba(10, 61, 98, 0.02)" : "rgba(10, 61, 98, 0.08)",
          },
          borderLeft: `4px solid ${notif.lu ? "transparent" : "rgb(25, 118, 210)"}`,
          alignItems: "flex-start",
        }}
      >
        {/* ICON STATUS */}
        <Box sx={{ mr: 2.5, mt: 0.5, display: "flex" }}>
          {notif.lu ? (
            <MarkEmailReadIcon sx={{ color: "text.secondary", fontSize: 20 }} />
          ) : (
            <NotificationsActiveIcon sx={{ color: "primary.main", fontSize: 20 }} />
          )}
        </Box>

        {/* TEXT */}
        <ListItemText
          primary={
            <Typography fontWeight={notif.lu ? 500 : 700} variant="subtitle2" sx={{ mb: 0.5 }}>
              {notif.titre}
            </Typography>
          }
          secondary={
            <Stack spacing={0.75}>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.5 }}>
                {notif.message}
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                {new Date(notif.dateEnvoi).toLocaleString("fr-FR", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </Typography>
            </Stack>
          }
        />

        {/* ACTIONS RIGHT SIDE */}
        <Stack spacing={1} alignItems="flex-end" sx={{ ml: 2 }}>
          
          {/* Preview Button */}
          <IconButton
            size="small"
            onClick={onPreview}
            sx={{
              bgcolor: "rgba(10, 61, 98, 0.08)",
              "&:hover": { bgcolor: "rgba(10, 61, 98, 0.15)" },
              borderRadius: "8px",
            }}
          >
            <VisibilityIcon sx={{ fontSize: 18, color: "primary.main" }} />
          </IconButton>

          {/* NEW Badge */}
          {!notif.lu && (
            <Chip
              label="Nouveau"
              color="primary"
              size="small"
              onClick={onMarkAsRead}
              sx={{
                height: 28,
                fontWeight: 600,
                fontSize: "0.7rem",
                cursor: "pointer",
              }}
            />
          )}
        </Stack>
      </ListItem>

      <Divider />
    </>
  );
}
