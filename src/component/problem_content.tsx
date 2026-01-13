interface Props {
  img: string;
  title: string;
  count: string;
}
const ProblemContent: React.FC<Props> = ({ img, title, count }) => {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-5">
        <img
          width={30}
          height={30}
          src={img}
          style={{ width: "30px", height: "30px", objectFit: "contain" }}
        />
        <p className="sm:text-[24px]">{title}</p>
      </div>
      <p className="text-[24px] font-extralight text-gray-400">{count}</p>
    </div>
  );
};

export default ProblemContent;
