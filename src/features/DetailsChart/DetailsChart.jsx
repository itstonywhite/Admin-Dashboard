import { useSyncExternalStore } from "react";
import { products } from "@/data/products";
import { tickets } from "@/data/tickets";
import { users } from "@/data/users";
import { generateChartData, getDashboardCounts } from "@/utils/home";
import {
  BarChart,
  Bar,
  Rectangle,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LabelList,
} from "recharts";

const COLORS = ["#16a34a", "#3b82f6", "#f59e0b", "#8b5cf6"];

const NARROW_QUERY = "(max-width: 639px)";

const subscribeToNarrowScreen = (callback) => {
  const mediaQuery = window.matchMedia(NARROW_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
};

const getIsNarrowScreen = () => window.matchMedia(NARROW_QUERY).matches;

// Splits multi-word labels into two lines so they don't overlap on phones
const TwoLineTick = ({ x, y, payload }) => {
  const [first, ...rest] = String(payload.value).split(" ");
  const lines = rest.length ? [first, rest.join(" ")] : [first];

  return (
    <text
      className="recharts-cartesian-axis-tick-value"
      x={x}
      y={y}
      textAnchor="middle"
      fill="#3f3f46"
      fontSize={12}
      fontWeight={500}
    >
      {lines.map((line, index) => (
        <tspan key={line} x={x} dy={index === 0 ? "0.71em" : "1.4em"}>
          {line}
        </tspan>
      ))}
    </text>
  );
};

const CustomBar = (props) => (
  <Rectangle {...props} fill={COLORS[props.index % COLORS.length]} />
);

function DetailsChart() {
  const isNarrow = useSyncExternalStore(
    subscribeToNarrowScreen,
    getIsNarrowScreen,
  );
  const { productsLength, usersLength, ticketsLength, adminsLength } =
    getDashboardCounts(products, users, tickets);
  const data = generateChartData(
    productsLength,
    usersLength,
    ticketsLength,
    adminsLength,
  );

  return (
    <div className="w-full p-4 sm:p-5 space-y-6 bg-surface border rounded-xl primary-border-color mt-6">
      <p className="text-lg font-semibold text-zinc-800">Dashboard Overview</p>

      <BarChart
        style={{
          width: "100%",
          height: isNarrow ? 300 : 360,
        }}
        responsive
        data={data}
        margin={{ top: 25, right: 15, left: 15, bottom: 10 }}
      >
        <CartesianGrid
          stroke="#e4e4e7"
          strokeDasharray="3 3"
          vertical={false}
        />
        <YAxis hide domain={[0, "dataMax"]} />
        <XAxis
          dataKey="name"
          interval={0}
          height={isNarrow ? 52 : undefined}
          tick={
            isNarrow
              ? TwoLineTick
              : {
                  fill: "#3f3f46",
                  fontSize: 13,
                  fontWeight: 500,
                }
          }
          tickMargin={12}
          axisLine={false}
          tickLine={false}
        />

        <Tooltip
          cursor={false}
          formatter={(value) => [value, "Count"]}
          contentStyle={{
            borderRadius: "10px",
            border: "1px solid #e4e4e7",
            fontSize: "13px",
          }}
        />

        <Bar
          dataKey="value"
          radius={[8, 8, 0, 0]}
          maxBarSize={90}
          shape={CustomBar}
        >
          <LabelList
            dataKey="value"
            position="top"
            fill="#27272a"
            fontSize={14}
            fontWeight={600}
          />
        </Bar>
      </BarChart>
    </div>
  );
}

export default DetailsChart;
