import { Box, Typography, Divider } from "@mui/material";
import ValidationRow from "../../../components/agent/ValidationRow";

export default function AgentDashboard() {
  return (
    <Box p={3}>
      <Typography variant="h4" fontWeight="bold">Dashboard Agent Municipal</Typography>
      <Divider sx={{ my: 2 }} />

      <ValidationRow />
    </Box>
  );
}
