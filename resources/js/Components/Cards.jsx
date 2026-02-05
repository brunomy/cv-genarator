import styled from "@emotion/styled";
import { Box } from "@mui/material";

const StyledCardRoot = styled(Box)({
  boxShadow: "2px 2px 5px #0000002e",
  background: "#fff",
  padding: "15px",
  borderRadius: "10px",
});

export function StyledCard({ children, className }) {
  return <StyledCardRoot className={className}>{children}</StyledCardRoot>;
}
