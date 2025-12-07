import {
  Card,
  CardHeader,
  CardContent,
  List,
  Typography
} from "@mui/material";

import { mesNotificationsApi } from "../../../api/citoyen";
import { useEffect, useState } from "react";
import NotificationItem from "../../../components/citoyen/NotificationItem";

export default function MesNotifications() {
  const [notifs, setNotifs] = useState([]);

  useEffect(() => {
    const citoyenId = localStorage.getItem("id");

    if (citoyenId) {
      mesNotificationsApi(citoyenId)
        .then(res => setNotifs(res.data))
        .catch(err => console.error(err));
    }
  }, []);

  return (
    <Card
      sx={{
        maxWidth: 650,
        mx: "auto",
        mt: 4,
        borderRadius: 4,
        boxShadow: 6
      }}
    >
      <CardHeader
        title="🔔 Mes notifications"
        sx={{ textAlign: "center" }}
      />

      <CardContent>
        {notifs.length === 0 ? (
          <Typography
            align="center"
            color="text.secondary"
          >
            Aucune notification pour le moment.
          </Typography>
        ) : (
          <List sx={{ maxHeight: 400, overflowY: "auto" }}>
            {notifs.map((n) => (
              <NotificationItem key={n.id} notif={n} />
            ))}
          </List>
        )}
      </CardContent>
    </Card>
  );
}
