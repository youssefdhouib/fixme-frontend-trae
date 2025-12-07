import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../../store/authStore";

export default function AutoRedirect() {
  const navigate = useNavigate();

  const role = useAuthStore((state) => state.role);

  useEffect(() => {
    console.log("AutoRedirect → role:", role);

    if (!role) {
      navigate("/login", { replace: true });
      return;
    }

    switch (role) {
      case "CITOYEN":
        navigate("/dashboard-citoyen", { replace: true });
        break;

      case "TECHNICIEN":
        navigate("/dashboard-technicien", { replace: true });
        break;

      case "AGENT_MUNICIPAL":
        navigate("/dashboard-agent", { replace: true });
        break;

      case "ADMIN":
        navigate("/dashboard-admin", { replace: true });
        break;

      default:
        navigate("/login", { replace: true });
        break;
    }
  }, [role, navigate]);

  return null;
}
