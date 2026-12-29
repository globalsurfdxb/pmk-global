export type MainData = {
  title: string;
  introduction: string;
  description: string;
};

const Main = ({ data }: { data: MainData }) => {
  return (
    <section className="relative">
      <div className="container relative py-120 ">
      <div className="absolute left-0 bottom-0 w-full h-px bg-border-color"></div>
        <div className="grid md:grid-cols-2 3xl:grid-cols-[auto_1049px] max-xl:gap-x-5 ">
          <div>
            <h2 className="text-23 leading-[1.304347826086957] font-semibold mb-30 text-secondary uppercase cmn-tracking">{data.title}</h2>
            <p className="max-w-[40ch] cmn-tracking leading-[1.555555555555556]">{data.introduction}</p>
          </div>
          <div>
            <p className="text-55 leading-[1.181818181818182] gradient-text cmn-tracking">{data.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Main;
