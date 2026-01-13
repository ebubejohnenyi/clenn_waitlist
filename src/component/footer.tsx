import { Form } from "antd";
import CustomButton from "./custom_button";
import Spacer from "./spacer";

const Footer = () => {
  return (
    <div className="bg-linear-to-br from-[#4D6BFF] to-[#CC66FF] py-10 lg:px-20 px-5 text-white">
      <p className="text-[24px] font-extralight">BE FIRST TO USE CLENN</p>
      <div className="lg:flex items-center justify-between">
        <h1 className="lg:text-[48px] lg:w-150">
          We're launching soon and onboarding early partners
        </h1>
        <Spacer className="h-5" />
        <h1 className="text-[32px] lg:w-75">
          Get early access, priority support, and help shape the product.
        </h1>
      </div>
      <Spacer className="h-10" />
      <Form className="flex flex-col justify-center items-center">
        <Form.Item
          rules={[{ required: true, message: "Input field is required" }]}
        >
          <input
            placeholder="John Deo"
            type="text"
            className="outline-none w-full lg:w-200 h-14 bg-white rounded-full text-black px-5"
          />
        </Form.Item>
        <Form.Item
          rules={[{ required: true, message: "Input field is required" }]}
        >
          <input
            placeholder="Email"
            type="email"
            className="outline-none w-full lg:w-200 h-14 bg-white rounded-full text-black px-5"
          />
        </Form.Item>
        <CustomButton
          title="JOIN THE EARLY LIST"
          className="lg:w-108.75 w-fit px-5 lg:h-18.5 h-15 flex justify-center items-center rounded-lg text-[#4D6BFF] bg-white "
        />
      </Form>
    </div>
  );
};

export default Footer;
