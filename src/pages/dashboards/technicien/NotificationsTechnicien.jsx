"use client"

import {
  Box,
  List,
  Typography,
  Paper,
  CircularProgress,
  Badge,
  Chip,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  Button,
} from "@mui/material"

import {
  getNotificationsByTechnicienApi,
  marquerNotificationLueApi,
  marquerToutLuTechnicienApi,
} from "../../../api/techniciens"

import { useEffect, useState } from "react"
import NotificationItem from "../../../components/citoyen/NotificationItem"
import NotificationsIcon from "@mui/icons-material/Notifications"
import useAuthStore from "../../../store/authStore"

export default function NotificationsTechnicien() {
  const [notifs, setNotifs] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)

  const technicienId = useAuthStore((state) => state.id)

  // --------------------------
  // LOAD NOTIFICATIONS
  // --------------------------
  useEffect(() => {
    if (!technicienId) {
      setLoading(false)
      return
    }

    const loadNotifications = async () => {
      try {
        const res = await getNotificationsByTechnicienApi(technicienId)
        setNotifs(res.data || [])
      } catch (err) {
        console.error("Error loading notifications:", err)
      } finally {
        setLoading(false)
      }
    }

    loadNotifications()
  }, [technicienId])

  const unreadCount = notifs.filter((n) => !n.lu).length

  // --------------------------
  // MARK ONE AS READ
  // --------------------------
  const handleMarkAsRead = async (id) => {
    try {
      await marquerNotificationLueApi(id)
      setNotifs((prev) => prev.map((n) => (n.id === id ? { ...n, lu: true } : n)))
    } catch (err) {
      console.error(err)
    }
  }

  // --------------------------
  // MARK ALL AS READ
  // --------------------------
  const handleMarkAll = async () => {
    if (!technicienId) return

    try {
      await marquerToutLuTechnicienApi(technicienId)
      setNotifs((prev) => prev.map((n) => ({ ...n, lu: true })))
    } catch (err) {
      console.error(err)
    }
  }

  // --------------------------
  // OPEN MODAL + MARK READ
  // --------------------------
  const openModal = (notif) => {
    setSelected(notif)
    if (!notif.lu) handleMarkAsRead(notif.id)
  }

  // --------------------------
  // LOADING
  // --------------------------
  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", minHeight: 400 }}>
        <CircularProgress sx={{ color: "primary.main" }} />
      </Box>
    )
  }

  return (
    <Box sx={{ width: "100%", pb: 4 }}>
      {/* --------------------------------------------------------------- */}
      {/* HEADER */}
      {/* --------------------------------------------------------------- */}
      <Box sx={{ mb: 4 }}>
        <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 1.5 }}>
          {/* Gradient Icon Box */}
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: "12px",
              background: "linear-gradient(135deg, #0a3d62 0%, #1b5e7e 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              position: "relative",
              boxShadow: "0 8px 24px rgba(10, 61, 98, 0.2)",
            }}
          >
            <Badge
              badgeContent={unreadCount}
              color="error"
              overlap="circular"
              sx={{ "& .MuiBadge-badge": { fontSize: "0.7rem", fontWeight: 700 } }}
            >
              <NotificationsIcon sx={{ fontSize: 24 }} />
            </Badge>
          </Box>

          {/* Titles */}
          <Box>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                color: "primary.main",
                letterSpacing: "-0.5px",
              }}
            >
              Mes notifications
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {notifs.length} notification{notifs.length !== 1 ? "s" : ""} • {unreadCount} non lue
              {unreadCount !== 1 ? "s" : ""}
            </Typography>
          </Box>
        </Stack>

        {/* Mark All As Read */}
        {unreadCount > 0 && (
          <Button variant="outlined" sx={{ mt: 1 }} onClick={handleMarkAll}>
            Marquer tout comme lu
          </Button>
        )}
      </Box>

      {/* --------------------------------------------------------------- */}
      {/* EMPTY STATE */}
      {/* --------------------------------------------------------------- */}
      {notifs.length === 0 ? (
        <Paper
          sx={{
            p: 6,
            textAlign: "center",
            borderRadius: "16px",
            background: "linear-gradient(135deg, rgba(10, 61, 98, 0.06) 0%, rgba(27, 94, 126, 0.03) 100%)",
            border: "2px solid rgba(10, 61, 98, 0.1)",
          }}
        >
          <Box
            sx={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              background: "linear-gradient(135deg, rgba(10, 61, 98, 0.1), rgba(27, 94, 126, 0.05))",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 2.5,
            }}
          >
            <NotificationsIcon sx={{ fontSize: 48, opacity: 0.4, color: "text.secondary" }} />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Aucune notification
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Vous recevrez des notifications ici.
          </Typography>
        </Paper>
      ) : (
        /* --------------------------------------------------------------- */
        /* LIST */
        /* --------------------------------------------------------------- */
        <Paper
          sx={{
            borderRadius: "16px",
            overflow: "hidden",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.08)",
            border: "1px solid rgba(0, 0, 0, 0.06)",
          }}
        >
          <List
            sx={{
              maxHeight: 700,
              overflowY: "auto",
              "&::-webkit-scrollbar": { width: 8 },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: "rgba(0,0,0,0.15)",
                borderRadius: 4,
              },
            }}
          >
            {notifs.map((n, idx) => (
              <Box key={n.id} onClick={() => openModal(n)} sx={{ cursor: "pointer" }}>
                <NotificationItem
                  notif={n}
                  onPreview={() => openModal(n)}
                  onMarkAsRead={() => handleMarkAsRead(n.id)}
                />
                {idx < notifs.length - 1 && (
                  <Box
                    sx={{
                      height: "1px",
                      background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.06), transparent)",
                    }}
                  />
                )}
              </Box>
            ))}
          </List>
        </Paper>
      )}

      {/* --------------------------------------------------------------- */}
      {/* MODAL PREVIEW */}
      {/* --------------------------------------------------------------- */}
      <Dialog open={!!selected} onClose={() => setSelected(null)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>{selected?.titre}</DialogTitle>
        <DialogContent>
          <Typography sx={{ mb: 2 }}>{selected?.message}</Typography>
          <Typography variant="caption" color="text.secondary">
            {selected && new Date(selected.dateEnvoi).toLocaleString("fr-FR")}
          </Typography>
        </DialogContent>
      </Dialog>
    </Box>
  )
}

