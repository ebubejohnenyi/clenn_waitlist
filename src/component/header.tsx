import CustomButton from "./custom_button";
import logo from "../assets/png/header_logo.png";

const Header = () => {
  return (
    <div className="flex justify-between items-center text-white">
      <img
        width={154}
        height={40}
        style={{
          width: "154px",
          height: "40px",
          objectFit: "contain",
        }}
        src={logo}
      />
      <ul className="hidden sm:flex justify-between items-center gap-10">
        <li>Products</li>
        <li>Features</li>
        <li>Marketplace</li>
        <li>Contact</li>
      </ul>
      <CustomButton
        title="Join the waitlist"
        className="bg-[#4D6BFF] py-2 px-3 text-nowrap rounded-md text-white"
      />
    </div>
  );
};

export default Header;
