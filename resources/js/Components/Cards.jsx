import styled from "@emotion/styled";
import { Box } from "@mui/material";

export function StyledCard({ children, className }) {
  const Style = styled(Box)({
    boxShadow: "2px 2px 5px #0000002e",
    background: "#fff",
    padding: "15px",
    borderRadius: "10px",
  });

  return <Style className={className}>{children}</Style>;
}