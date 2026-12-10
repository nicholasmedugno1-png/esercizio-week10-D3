import { Component } from "react";
import { Alert } from "react-bootstrap";

class MyAlert extends Component {
  render() {
    const { text, variant = "success", onClose } = this.props;

    if (!text) return null;

    return (
      <Alert
        variant={variant}
        data-bs-theme="dark"
        dismissible={Boolean(onClose)}
        onClose={onClose}
      >
        {text}
      </Alert>
    );
  }
}

export default MyAlert; 