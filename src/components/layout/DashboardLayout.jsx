"use client"

import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  AppBar,
  Toolbar,
  Typography,
  Avatar,
  Menu,
  MenuItem,
  IconButton,
  Divider,
} from "@mui/material"
import { useNavigate } from "react-router-dom"
import useAuthStore from "../../store/authStore"
import logo from "../../assets/logo.png"
import DashboardIcon from "@mui/icons-material/Dashboard"
import AssignmentIcon from "@mui/icons-material/Assignment"
import AddCircleIcon from "@mui/icons-material/AddCircle"
import NotificationsIcon from "@mui/icons-material/Notifications"
import PersonIcon from "@mui/icons-material/Person"
import LogoutIcon from "@mui/icons-material/Logout"
import MenuIcon from "@mui/icons-material/Menu"
import BuildIcon from "@mui/icons-material/Build"
import ReportProblemIcon from "@mui/icons-material/ReportProblem"
import { useState , useEffect } from "react"
import { getCitoyenByIdApi } from "../../api/citoyen"
import { getTechnicienByIdApi } from "../../api/techniciens"

const drawerWidth = 280
const iconMap = {
  Dashboard: <DashboardIcon />,
  "Mes Demandes": <AssignmentIcon />,
  "Mes demandes": <AssignmentIcon />,
  "Nouvelle demande": <AddCircleIcon />,
  "Soumettre une Demande": <AddCircleIcon />,
  "Soumettre Demande": <AddCircleIcon />,
  "Soumettre demande": <AddCircleIcon />,
  Interventions: <BuildIcon />,
  "Soumettre une Réclamation": <ReportProblemIcon />,
  "Mes Réclamations": <ReportProblemIcon />,
  Notifications: <NotificationsIcon />,
  "Mon Profil": <PersonIcon />,
  "Mes Notifications": <NotificationsIcon />,
  "Mes notifications": <NotificationsIcon />,
  "Mon profil": <PersonIcon />,
  "Mon Profil Technicien": <PersonIcon />,
}

export default function DashboardLayout({ title, menuItems, children }) {
  const navigate = useNavigate()
  const { logout, email, id, role } = useAuthStore()
  const [anchorEl, setAnchorEl] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleProfileMenuClose = () => {
    setAnchorEl(null)
  }

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen)
  }

  const handleProfileClick = () => {
    handleProfileMenuClose()
    // Navigate to profile based on role
    if (role === "CITOYEN") {
      navigate("/dashboard-citoyen/mon-profil")
    } else if (role === "TECHNICIEN") {
      navigate("/dashboard-technicien/mon-profil")
    } else if (role === "ADMIN") {
      navigate("/dashboard-admin/mon-profil")
    } else if (role === "AGENT_MUNICIPAL") {
      navigate("/dashboard-agent/mon-profil")
    }
  }

const [profile, setProfile] = useState({
  nom: "",
  prenom: "",
});

useEffect(() => {
  const loadProfile = async () => {
    if (!id || !role) return;
    
    try {
      let res;
      if (role === "CITOYEN") {
        res = await getCitoyenByIdApi(id);
      } else if (role === "TECHNICIEN") {
        res = await getTechnicienByIdApi(id);
      } else {
        // For admin and agent, we might not have APIs yet, so skip
        return;
      }

      setProfile({
        nom: res.data.nom || "",
        prenom: res.data.prenom || "",
      });

      console.log("Profil chargé :", res.data.nom, res.data.prenom);
    } catch (e) {
      console.error("Erreur chargement profil :", e);
    }
  };

  loadProfile();
}, [id, role]);

  // Drawer content component
  const drawerContent = (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column", backgroundColor: "#f8f9fa" }}>
      {/* Logo section with enhanced styling */}
      <Box
        sx={{
          p: 2.5,
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          background: "linear-gradient(135deg, #0a3d62 0%, #1b5e7e 100%)",
          color: "white",
          borderBottom: "2px solid rgba(255,255,255,0.1)",
        }}
      >
        <Box
          sx={{
            width: 44,
            height: 44,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "rgba(255,255,255,0.2)",
            borderRadius: 1.5,
          }}
        >
          <img
            src={logo || "/placeholder.svg"}
            alt="FixMe logo"
            style={{ width: 28, height: 28, objectFit: "contain" }}
          />
        </Box>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1 }}>
            FixMe
          </Typography>
          <Typography variant="caption" sx={{ opacity: 0.8 }}>
            Dashboard
          </Typography>
        </Box>
      </Box>

      {/* Navigation menu with hover effects */}
      <List sx={{ flex: 1, pt: 2, px: 1.5 }}>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.label}
            onClick={() => {
              navigate(item.path)
              setMobileOpen(false)
            }}
            sx={{
              mb: 1,
              borderRadius: 1.5,
              color: "text.primary",
              transition: "all 0.2s ease",
              position: "relative",
              "&:hover": {
                backgroundColor: "primary.main",
                color: "white",
                transform: "translateX(4px)",
                "& .MuiSvgIcon-root": {
                  color: "white",
                },
              },
              "& .MuiSvgIcon-root": {
                mr: 2,
                transition: "color 0.2s",
                color: "primary.main",
              },
            }}
          >
            {iconMap[item.label] && (
              <Box sx={{ display: "flex", alignItems: "center", mr: 1 }}>{iconMap[item.label]}</Box>
            )}
            <ListItemText
              primary={item.label}
              sx={{
                "& .MuiTypography-root": {
                  fontSize: "0.95rem",
                  fontWeight: 500,
                },
              }}
            />
          </ListItemButton>
        ))}
      </List>

      <Divider sx={{ my: 1 }} />
      {/* User info footer with better styling */}

    </Box>
  )

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      {/* AppBar with gradient and shadow */}
      <AppBar
        position="fixed"
        sx={{
          zIndex: 1201,
          background: "linear-gradient(135deg, #0a3d62 0%, #1b5e7e 100%)",
          boxShadow: "0 4px 20px rgba(10, 61, 98, 0.15)",
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between", px: { xs: 2, sm: 3 } }}>
          {/* Left: Menu icon + Title */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <IconButton
              color="inherit"
              sx={{
                display: { sm: "none" },
                transition: "transform 0.2s",
                "&:hover": { transform: "scale(1.1)" },
              }}
              onClick={handleDrawerToggle}
            >
              <MenuIcon />
            </IconButton>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                display: { xs: "none", sm: "block" },
                letterSpacing: "0.3px",
              }}
            >
              {title}
            </Typography>
          </Box>

          {/* Right: User avatar + dropdown */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box
              onClick={handleProfileMenuOpen}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                cursor: "pointer",
                p: 1,
                borderRadius: 1.5,
                transition: "all 0.2s",
                "&:hover": { backgroundColor: "rgba(255, 255, 255, 0.12)" },
              }}
            >
              <Avatar
                sx={{
                  width: 38,
                  height: 38,
                  backgroundColor: "rgba(255, 255, 255, 0.25)",
                  color: "white",
                  fontWeight: 700,
                  border: "2px solid rgba(255, 255, 255, 0.3)",
                }}
              >
                {profile.prenom ? profile.prenom[0].toUpperCase() : "U"}
              </Avatar>
              <Box sx={{ display: { xs: "none", sm: "block" } }}>
                <Typography variant="body2" sx={{ fontWeight: 600, color: "white" }}>
                  {profile.prenom} {profile.nom}
                </Typography>
                <Typography variant="caption" sx={{ color: "rgba(255, 255, 255, 0.75)" }}>
                  {email}
                </Typography>
              </Box>
            </Box>

            {/* User menu dropdown */}
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleProfileMenuClose}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              transformOrigin={{ vertical: "top", horizontal: "right" }}
            >
              <MenuItem
                onClick={handleProfileClick}
                sx={{
                  transition: "all 0.2s",
                  "&:hover": { backgroundColor: "#f5f5f5" },
                }}
              >
                <PersonIcon sx={{ mr: 1.5, color: "primary.main" }} />
                Mon Profil
              </MenuItem>
              <Divider />
              <MenuItem
                onClick={handleLogout}
                sx={{
                  transition: "all 0.2s",
                  "&:hover": { backgroundColor: "#ffebee" },
                }}
              >
                <LogoutIcon sx={{ mr: 1.5, color: "error.main" }} />
                <Typography sx={{ color: "error.main", fontWeight: 500 }}>Déconnexion</Typography>
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Desktop Drawer with enhanced styling */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
            mt: 8,
            borderRight: "1px solid #e0e0e0",
            backgroundColor: "#f8f9fa",
          },
          display: { xs: "none", sm: "block" },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        sx={{
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
            backgroundColor: "#f8f9fa",
          },
          display: { xs: "block", sm: "none" },
        }}
      >
        {drawerContent}
      </Drawer>


      {/* Main content area */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          pt: 10, // navbar offset
          minHeight: "100vh",
          mt: 5 ,  

          display: "flex",
          justifyContent: "center",
          backgroundColor: "#f5f7fa", // subtle modern grey
          py: 4,
        }}
      >
        {/* Page container */}
        <Box
          sx={{
            width: "100%",
            maxWidth: "1200px",
            mt: 3,   // or 4 if you want more space

            background: "white",
            borderRadius: 3,
            px: { xs: 2, sm: 4 },
            py: { xs: 3, sm: 4 },

            // Very modern shadow
            boxShadow: "0 8px 24px rgba(0,0,0,0.05)",

            // Light border for premium feel
            border: "1px solid rgba(0,0,0,0.06)",

            // Smooth animation
            transition: "box-shadow 0.2s ease, transform 0.2s ease",
            "&:hover": {
              boxShadow: "0 12px 32px rgba(0,0,0,0.08)",
              transform: "translateY(-2px)",
            },
          }}
        >
          {children}
        </Box>
      </Box>


    </Box>
  )
}
