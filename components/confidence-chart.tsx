"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

interface ConfidenceChartProps {
  breakdown: {
    factualAccuracy: number;
    sourceCredibility: number;
    writingStyle: number;
    crossReference: number;
  };
}

export function ConfidenceChart({ breakdown }: ConfidenceChartProps) {
  const data = [
    { name: "Factual Accuracy", value: breakdown.factualAccuracy, color: "#a78bfa" },
    { name: "Source Credibility", value: breakdown.sourceCredibility, color: "#c084fc" },
    { name: "Writing Style", value: breakdown.writingStyle, color: "#22c55e" },
    { name: "Cross Reference", value: breakdown.crossReference, color: "#818cf8" },
  ];

  return (
    <div className="glass-strong rounded-2xl p-6">
      <h4 className="text-lg font-semibold text-foreground mb-6">Analysis Breakdown</h4>
      
      <div className="h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={4}
              dataKey="value"
              strokeWidth={0}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(15, 15, 25, 0.9)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "12px",
                padding: "12px",
              }}
              itemStyle={{ color: "#fff" }}
              formatter={(value: number) => [`${value}%`, ""]}
            />
            <Legend
              verticalAlign="bottom"
              height={36}
              formatter={(value) => <span style={{ color: "#9ca3af", fontSize: "12px" }}>{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Score bars */}
      <div className="space-y-4 mt-6">
        {data.map((item) => (
          <div key={item.name}>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">{item.name}</span>
              <span className="text-foreground font-medium">{item.value}%</span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-1000 ease-out"
                style={{
                  width: `${item.value}%`,
                  backgroundColor: item.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
