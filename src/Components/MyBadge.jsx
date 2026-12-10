import { Badge } from "react-bootstrap";

function MyBadge({ bg = "secondary", text, className = "", children }) {
  if (!children) return null;

  return (
    <Badge bg={bg} text={text} className={className}>
      {children}
    </Badge>
  );
}

export default MyBadge;