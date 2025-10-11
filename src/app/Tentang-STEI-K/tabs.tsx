"use client";

import React, { useState } from "react";
import TabsButton from "./tabsButton";
import Link from "next/link";

type TabId = "tab1" | "tab2";

const tabs = [
  { id: "tab1" as TabId, label: "IF" },
  { id: "tab2" as TabId, label: "STI" },
  { id: "tab3" as TabId, label: "Kurikulum" },
] as const;

const tabContent = {
  tab1: (
    <div>
      <h2 className="mb-3 text-2xl font-bold">Teknik Informatika</h2>
      <p className="mb-2">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus rhoncus
        non dui interdum aliquam. Donec luctus non turpis at euismod.
        Pellentesque dapibus vel ligula et mollis. Pellentesque ut erat id metus
        dapibus auctor eu sit amet mauris. Sed suscipit, libero pulvinar
        molestie egestas, quam dolor placerat eros, nec ultrices leo orci non
        ipsum. Etiam ultricies libero neque. Integer est orci, mollis vitae
        volutpat id, iaculis id orci. Etiam nec varius ex.
      </p>
    </div>
  ),
  tab2: (
    <div>
      <h2 className="mb-3 text-2xl font-bold">
        Sistem Teknologi dan Informasi
      </h2>
      <p className="mb-2">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus rhoncus
        non dui interdum aliquam. Donec luctus non turpis at euismod.
        Pellentesque dapibus vel ligula et mollis. Pellentesque ut erat id metus
        dapibus auctor eu sit amet mauris. Sed suscipit, libero pulvinar
        molestie egestas, quam dolor placerat eros, nec ultrices leo orci non
        ipsum. Etiam ultricies libero neque. Integer est orci, mollis vitae
        volutpat id, iaculis id orci. Etiam nec varius ex.
      </p>
    </div>
  ),
  tab3: (
    <div className="flex flex-col h-87 md:h-32">
      <h2 className="mb-3 text-2xl font-bold">Kurikulum STEI-K 2024</h2>
      <Link
        href="https://six.itb.ac.id/pub/kur2024/135 "
        target="_blank"
        className="mb-2 my-5 md:my-3 underline hover:text-gray-500"
      >
        Teknik Informatika
      </Link>
      <Link
        href="https://six.itb.ac.id/pub/kur2024/182"
        target="_blank"
        className="mb-2 my-3 md:my-1 underline hover:text-gray-500"
      >
        Sistem Teknologi dan Informasi
      </Link>
    </div>
  ),
} as Record<TabId, React.ReactElement>;

const Tabs = () => {
  const [activeTab, setActiveTab] = useState<TabId>("tab1");

  return (
    <div className="flex flex-col w-full bg-white rounded-2xl max-h-120 p-8 mx-10 shadow-xl h-full">
      <div className="flex flex-wrap border-b mb-4 shrink-0">
        {tabs.map((tab) => (
          <TabsButton
            key={tab.id}
            id={tab.id}
            label={tab.label}
            isActive={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
          />
        ))}
      </div>

      <div className="flex-1 overflow-y-auto">{tabContent[activeTab]}</div>
    </div>
  );
};

export default Tabs;
