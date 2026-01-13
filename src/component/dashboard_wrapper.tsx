import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}
const DashboardWrapper: React.FC<Props> = ({ children }) => {
  return <div className="py-5 px-2 lg:px-20 sm:py-10 md:px-5">{children}</div>;
};
export default DashboardWrapper;
