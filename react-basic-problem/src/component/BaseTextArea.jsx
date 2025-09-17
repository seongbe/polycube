import React from "react";

// className은 제외하고 모든 props를 textarea에 전달
const BaseTextArea = React.forwardRef((props, ref) => {
  const { className, ...rest } = props;
  return <textarea ref={ref} {...rest} />;
});

export default BaseTextArea;
