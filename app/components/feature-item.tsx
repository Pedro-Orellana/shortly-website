type FeatureItemProps = {
  marginTop?: string;
  imageSource: string;
  title: string;
  content: string;
};

const FeatureItem = ({
  marginTop = "0",
  imageSource,
  title,
  content,
}: FeatureItemProps) => {
  return (
    <div
      className={`relative flex flex-col items-center rounded-lg bg-white z-40 md:mt-${marginTop} md:w-1/3 md:items-baseline`}
    >
      {/* image container */}
      <div className="flex items-center justify-center absolute left-1/2 -ml-10 -top-10 w-20 h-20 bg-gray-800 rounded-full md:ml-0 md:left-7">
        <img src={imageSource} alt="feature logo" />
      </div>

      <h3 className="text-xl font-bold text-center px-6 mt-20 md:text-left">
        {title}
      </h3>

      <p className="text-md text-center text-gray-500 max-w-md p-6 md:text-left">
        {content}
      </p>
    </div>
  );
};

export default FeatureItem;
