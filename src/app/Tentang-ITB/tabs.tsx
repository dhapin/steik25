"use client";

import React, { useState } from "react";
import TabsButton from "../components/tabsButton";
import Link from "next/link";

type TabId = "tab1" | "tab2";

const tabs = [
  { id: "tab1" as TabId, label: "Sejarah" },
  { id: "tab2" as TabId, label: "Fakultas" },
  { id: "tab3" as TabId, label: "Multi Kampus" },
] as const;

const tabContent = {
  tab1: (
    <div className="md:h-50">
      <h2 className="mb-3 text-2xl font-bold">Sejarah ITB</h2>
      <p className="mb-2">
        Sejarah ITB dimulai pada tahun 1920 sebagai de Technische Hoogeschool te
        Bandung (TH) yang didirikan oleh pemerintah kolonial Belanda. Setelah
        Indonesia merdeka, namanya berubah menjadi Sekolah Tinggi Teknik (STT)
        Bandung, dan sempat menjadi bagian dari Universitas Indonesia pada tahun
        1950-1959. Akhirnya, pada tanggal 2 Maret 1959, ITB diresmikan dengan
        nama Institut Teknologi Bandung
      </p>
    </div>
  ),
  tab2: (
    <div>
      <h2 className="mb-3 text-2xl font-bold">
        12 Fakultas dan Sekolah di ITB
      </h2>
      <p className="mb-2">
        <ol className="list-decimal space-y-2 pl-6 ml-0">
          <li className="mb-2">Fakultas Ilmu dan Teknologi Kebumian (FITB)</li>
          <li className="mb-2">
            Fakultas Matematika dan Ilmu Pengetahuan Alam (FMIPA)
          </li>
          <li className="mb-2">Fakultas Seni Rupa dan Desain (FSRD)</li>
          <li className="mb-2">Fakultas Teknologi Industri (FTI)</li>
          <li className="mb-2">Fakultas Teknik Mesin dan Dirgantara (FTMD)</li>
          <li className="mb-2">
            Fakultas Teknik Pertambangan dan Perminyakan (FTTM)
          </li>
          <li className="mb-2">Fakultas Teknik Sipil dan Lingkungan (FTSL)</li>
          <li className="mb-2">
            Sekolah Arsitektur, Perencanaan dan Pengembangan Kebijakan (SAPPK)
          </li>
          <li className="mb-2">Sekolah Bisnis dan Manajemen (SBM)</li>
          <li className="mb-2">Sekolah Ilmu dan Teknologi Hayati (SITH)</li>
          <li className="mb-2">Sekolah Farmasi (SF)</li>
          <li className="mb-4">
            Sekolah Teknik Elektro dan Informatika (STEI)
          </li>
        </ol>
        <Link
          href="https://itb.ac.id/fakultas-dan-sekolah"
          target="_blank"
          className="text-blue-400 underline hover:text-blue-300"
        >
          Untuk informasi lebih lanjut bisa klik di sini
        </Link>
      </p>
    </div>
  ),
  tab3: (
    <div className="flex flex-col h-87 md:h-50">
      <h2 className="mb-3 text-2xl font-bold">Multi Kampus ITB</h2>
      <ol className="list-decimal space-y-2 pl-6 ml-0">
        <li className="mb-2">ITB Kampus Ganesha</li>
        <li className="mb-2">
          ITB Kampus Jatinangor
        </li>
        <li className="mb-2">ITB Kampus Cirebon</li>
        <li className="mb-2">ITB Kampus Jakarta</li>
      </ol>
    </div>
  ),
} as Record<TabId, React.ReactElement>;

const Tabs = () => {
  const [activeTab, setActiveTab] = useState<TabId>("tab1");

  return (
    <div className="flex flex-col w-full bg-white rounded-2xl max-h-120 p-8 mx-4 shadow-xl h-full">
      <div className="flex flex-nowrap overflow-x-auto border-b mb-4 shrink-0">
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
