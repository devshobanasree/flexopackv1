export default function ProgressBar({ percentage, labelName }) {
  return (
    <div
      className="grid items-center justify-items-center gap-y-4"
      // x-data="{ circumference: 2 * 22 / 7 * 120 }"
    >
      <div
        className="relative flex items-center justify-center gap-x-4"
        // x-data='{ circumference: 2 * 22 / 7 * 120 }'
      >
        <span className={""}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 100 100"
            width="100%"
            height="100%"
            // style="border:1px dashed black"
          >
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="currentColor"
              strokeWidth="5"
              strokeDasharray="0"
              strokeDashoffset="inherit"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="transparent"
              className={"stroke-indigo-100"}
            />
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="currentColor"
              strokeWidth="5"
              strokeDasharray="360"
              strokeDashoffset="inherit"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="transparent"
              className={"stroke-indigo-500"}
            />

            <animate
              attributeType="XML"
              attributeName="stroke-dashoffset"
              from="0"
              to="360"
              values="0;360"
              dur="10s"
              accelerate="0.5"
              repeatCount="indefinite"
              fill="royalblue"
            />
          </svg>
        </span>
        <span
          className="absolute text-sm font-bold sm:text-lg md:text-xl lg:text-3xl"
          // x-text="`${currentSkill.percent}%`"
        >
          {percentage}%
        </span>
      </div>

      <span
        className={"text-sm font-semibold sm:text-base md:text-xl lg:text-2xl"}
      >
        {labelName}
      </span>
    </div>
  );
}
