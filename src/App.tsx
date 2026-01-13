import CustomButton from "./component/custom_button";
import DashboardWrapper from "./component/dashboard_wrapper";
import Header from "./component/header";
import Spacer from "./component/spacer";
import bg from "./assets/png/bg.png";
import fuelBg from "./assets/png/fuel.png";
import keg from "./assets/png/keg.png";
import atm from "./assets/png/atm.png";
import speed from "./assets/png/speed.png";
import alarm from "./assets/png/alarm.png";
import logo from "./assets/png/footer_logo.png";
import { TypeAnimation } from "react-type-animation";
import { PlusOutlined } from "@ant-design/icons";
import { Divider } from "antd";
import ProblemContent from "./component/problem_content";
import SolutionContent from "./component/solution_content";
import Footer from "./component/footer";

function App() {
  return (
    <div
      className="bg-cover bg-center lg:h-200 md:h-150 h-140 "
      style={{ backgroundImage: `url(${bg})`, borderRadius: "0 0 5% 5%" }}
    >
      <DashboardWrapper>
        <Header />
        <div className="flex flex-col justify-center items-center">
          <Spacer className="h-5 lg:h-30 md:h-5" />
          <div className="border border-gray-100 flex items-center gap-2 h-11 px-5 w-fit rounded-full overflow-hidden">
            <p className="text-gray-400">Coming soon..</p>
            <div className="flex items-center gap-2">
              <CustomButton
                title="Join the waitlist"
                className="text-white text-nowrap"
              />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="9"
                viewBox="0 0 16 9"
              >
                <path
                  fill="white"
                  d="M12.5 5h-9c-.28 0-.5-.22-.5-.5s.22-.5.5-.5h9c.28 0 .5.22.5.5s-.22.5-.5.5"
                />
                <path
                  fill="white"
                  d="M10 8.5a.47.47 0 0 1-.35-.15c-.2-.2-.2-.51 0-.71l3.15-3.15l-3.15-3.15c-.2-.2-.2-.51 0-.71s.51-.2.71 0l3.5 3.5c.2.2.2.51 0 .71l-3.5 3.5c-.1.1-.23.15-.35.15Z"
                />
              </svg>
            </div>
          </div>
          <Spacer className="h-5" />
          <h1 className="text-2xl lg:text-7xl md:text-5xl text-white h-17.5">
            Intelligent Fuel{" "}
            <TypeAnimation
              preRenderFirstString={true}
              sequence={[
                "Management",
                1000,
                "Variance",
                1000,
                "Reconciliation",
                1000,
                "End-of-Sales",
                1000,
              ]}
              speed={50}
              repeat={Infinity}
              className="text-[#CC66FF]"
            />
          </h1>
          <div className="flex flex-col justify-center items-center text-white">
            <h1 className="text-2xl lg:text-7xl md:text-5xl">
              Zero Guesswork.
            </h1>
            <Spacer className="h-5" />
            <p className="lg:w-3/5 md:w-full text-center">
              Artificial Intelligence layer for fuel stations across Africa,
              exposing accurate fuel variance where losses happen,generating
              tamper-proof audit trail, automating reconciliation and end-of-day
              sales.
            </p>
            <Spacer className="h-5" />
            <div className="flex gap-10 items-center">
              <CustomButton
                title="JOIN THE WAITLIST"
                className="bg-[#4D6BFF] py-2 px-3 rounded-md text-white"
              />
            </div>
          </div>
        </div>
        <Spacer className="h-20" />
        <div className="bg-[#F1F6FD] rounded-md lg:h-80 md:h-50 py-5 flex flex-col justify-center items-center lg:mx-20 overflow-hidden">
          <h3 className="lg:text-4xl bg-linear-to-br from-[#4D6BFF] to-[#A0B2FF] bg-clip-text text-transparent">
            What do you need to do?
          </h3>
          <Spacer className="lg:h-10 h-5" />
          <div className="rounded-full h-14 bg-[#E3EAF3] flex justify-between px-5">
            <div className="flex items-center gap-3">
              <PlusOutlined />
              <input
                placeholder="Make any request"
                className="outline-none w-full lg:w-3xl md:w-md"
              />
            </div>
          </div>
        </div>
        <Spacer className="lg:h-20 h-10" />
        <div className="lg:flex md:block justify-center items-center gap-10">
          <div className="lg:w-162.5 md:w-full">
            <h3 className="text-[36px]">The Reality of Fuel Operation</h3>
            <p>
              Fuel stations lose money every day, not because sales are low, but
              they cannot accurately track their fuel
            </p>
            <Divider style={{ backgroundColor: "gray" }} />
            <ProblemContent
              img={speed}
              title="Manual reconciliation is slow and error-prone"
              count="01"
            />
            <Divider style={{ backgroundColor: "gray" }} />
            <ProblemContent
              img={atm}
              title="POS numbers don't always match tank readings"
              count="02"
            />
            <Divider style={{ backgroundColor: "gray" }} />
            <ProblemContent
              img={keg}
              title="Variance, and leakages go unnoticed"
              count="03"
            />
            <Divider style={{ backgroundColor: "gray" }} />
            <ProblemContent
              img={alarm}
              title="End-of-day disputes waste time and trust"
              count="04"
            />
            <Spacer className="h-5" />
            <p className="font-extralight text-sm lg:w-125">
              Daily reconciliation often means handwritten logs, spreadsheets,
              and late nights. Numbers are rechecked, recalculated, and still
              uncertain, leaving room for mistakes that quietly compound over
              time.
            </p>
            <Spacer className="h-5" />
            <p className="flex items-center gap-2 text-sm font-extralight">
              LEARN MORE{" "}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="9"
                viewBox="0 0 16 9"
              >
                <path
                  fill="currentColor"
                  d="M12.5 5h-9c-.28 0-.5-.22-.5-.5s.22-.5.5-.5h9c.28 0 .5.22.5.5s-.22.5-.5.5"
                />
                <path
                  fill="currentColor"
                  d="M10 8.5a.47.47 0 0 1-.35-.15c-.2-.2-.2-.51 0-.71l3.15-3.15l-3.15-3.15c-.2-.2-.2-.51 0-.71s.51-.2.71 0l3.5 3.5c.2.2.2.51 0 .71l-3.5 3.5c-.1.1-.23.15-.35.15Z"
                />
              </svg>
            </p>
            <Spacer className="h-1" />
            <Divider style={{ backgroundColor: "gray" }} />
          </div>
          <div
            className="hidden lg:block bg-contain bg-no-repeat bg-center h-157.5 w-100.75"
            style={{
              backgroundImage: `url(${fuelBg})`,
              borderRadius: "10px",
            }}
          ></div>
        </div>
        <Spacer className="h-10" />
        <div className="flex flex-col items-center">
          <h3 className="text-[24px] font-extralight">MEET CLENN</h3>
          <h3 className="text-[24px] lg:text-[43px] sm:w-175 text-center">
            Clenn replaces manual reconciliation with intelligent automation.
          </h3>
          <Spacer className="h-6" />
          <div className="sm:flex gap-6 justify-start items-start">
            <div>
              <p className="text-sm sm:w-100">
                It connect your POS sales data, openings and closing pump meter
                readings, into one clear system-powered by AI-to expose
                variance, show you exactly where losses is happening, what was
                sold, what should be there, and what isn't.
              </p>
              <Spacer className="sm:h-5" />
              <SolutionContent name="NO GUESSWORK" />
              <SolutionContent name="NO OPERATING BLINDLY" />
              <SolutionContent name="JUST ACCURATE NUMBERS YOU CAN TRUST" />
              <SolutionContent name="TAMPER-PROOF AUDIT TRIAL" />
            </div>
            <div
              className="hidden md:hidden lg:block sm:block bg-contain bg-no-repeat bg-center h-69.5 w-50.5"
              style={{
                backgroundImage: `url(${fuelBg})`,
                borderRadius: "10px",
              }}
            ></div>
            <div className="hidden md:hidden lg:block bg-[#EBEFFF] h-69.5 w-50.5 rounded-lg py-5 px-3 sm:flex justify-between flex-col">
              <div className="flex justify-between flex-col gap-5">
                <p>Reconciliation done is less than 5min</p>
                <h1 className="text-[28px] font-black">95%</h1>
              </div>
              <img
                width={76.5}
                height={21}
                style={{
                  width: "76.5px",
                  height: "21px",
                  objectFit: "contain",
                }}
                src={logo}
              />
            </div>
            <div>
              <Spacer className="h-6 sm:h-0" />
              <h1 className="text-[28px] lg:w-50 bg-linear-to-br from-[#4D6BFF] to-[#A0B2FF] bg-clip-text text-transparent">
                Who is Clenn built for?
              </h1>
              <SolutionContent name="FUEL STATIONS OWNERS" />
              <SolutionContent name="STATION MANAGERS & AUDITORS" />
              <SolutionContent name="OIL MARKETERS & OPERATORS" />
              <SolutionContent name="MULTI-STATION NETWORK" />
            </div>
          </div>
        </div>
      </DashboardWrapper>
      <Footer />
    </div>
  );
}

export default App;
