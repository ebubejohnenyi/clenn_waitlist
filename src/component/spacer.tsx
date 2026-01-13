import type { HTMLAttributes } from "react";

interface Props extends HTMLAttributes<HTMLDivElement> {}
const Spacer: React.FC<Props> = ({ ...rest }) => {
  return <div {...rest}></div>;
};

export default Spacer;
