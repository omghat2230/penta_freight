import { useEffect, useState } from "react";

const AnimatedNumber = ({ value }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;

    const interval = setInterval(() => {
      start += 1;

      setCount(start);

      if (start >= value) {
        clearInterval(interval);
      }
    }, 10);

    return () => clearInterval(interval);
  }, [value]);

  return <span>{count}</span>;
};

const StatsSection = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">

      {/* Box 1 */}
      <div>
        <h1 className="text-white text-4xl md:text-6xl font-bold">
          <AnimatedNumber value={7} />+
        </h1>

        <p className="text-white mt-2">
          Strategic Domestic Offices
        </p>
      </div>

      {/* Box 2 */}
      <div>
        <h1 className="text-white text-4xl md:text-6xl font-bold">
          USA
        </h1>

        <p className="text-white mt-2">
          Global Presence
        </p>
      </div>

      {/* Box 3 */}
      <div>
        <h1 className="text-white text-4xl md:text-6xl font-bold">
          <AnimatedNumber value={200} />+
        </h1>

        <p className="text-white mt-2">
          Logistics Experts
        </p>
      </div>

      {/* Box 4 */}
      <div>
        <h1 className="text-white text-4xl md:text-6xl font-bold">
          <AnimatedNumber value={50} />+
        </h1>

        <p className="text-white mt-2">
          Awards & Accolades
        </p>
      </div>

    </div>
  );
};

export default StatsSection;