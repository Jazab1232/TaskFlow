import { Card } from "@/components/ui/card";
import { ReactNode } from "react";

interface OverviewCardProps {
  icon: ReactNode;
  title: string;
  value: number | string;
  line1: string;
  line1Value?: string | number;
  line1Color?: string;
  line2?: string;
  line2Value?: string | number;
  line2Color?: string;
}

export default function OverviewCard({
  icon,
  title,
  value,
  line1,
  line1Value,
  line1Color = "#64748B",
  line2,
  line2Value,
  line2Color = "#16A34A",
}: OverviewCardProps) {
  return (
    <Card className="p-3 rounded-xl text-[#0F172A] flex flex-col gap-2 border-gray-100">
      <p className="text-[14px] font-bold flex justify-start items-center gap-2">
        {icon}
        <span>{title}</span>
      </p>

      <p className="text-5xl font-extrabold py-2">{value}</p>

      <p className={`text-[14px]`} style={{ color: line1Color }}>
        {line1} <span>{line1Value}</span>
      </p>

      {line2 && (
        <p className={`text-[14px]`} style={{ color: line2Color }}>
          {line2} <span>{line2Value}</span>
        </p>
      )}
    </Card>
  );
}
