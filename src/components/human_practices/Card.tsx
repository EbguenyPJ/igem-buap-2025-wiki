import { type LucideIcon } from "lucide-react";
import React from "react";

type Props = {
  icon: LucideIcon;
  title: string;
  list: string[];
};

const Card = ({ icon, title, list }: Props) => {
    const IconCard = icon
  return (
    <div className="border rounded flex flex-col items-center p-5 gap-4">
      <div className="bg-linear-to-r from-primary/80 to-primary/40 p-4 rounded-full ">
        <IconCard className="text-white"/>
      </div>
      <h1 className="font-semibold text-2xl text-primary">{title}</h1>
      <ul className="list-disc flex flex-col gap-2">
        {list.map((item) => {
          return <li className="list-item text-primary/70">{item}</li>;
        })}
      </ul>
    </div>
  );
};

export default Card;
