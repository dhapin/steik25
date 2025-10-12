"use client";

import React, { useState } from "react";
import TabsButton from "../components/tabsButton";
import Link from "next/link";

type TabId = "tab1" | "tab2" | "tab3";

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
    <div className="md:max-h-84">
      <h2 className="mb-3 text-2xl font-bold">
        12 Fakultas dan Sekolah di ITB
      </h2>
      <div className="mb-2">
        <ol className="list-decimal space-y-4 pl-6 ml-0">
          <li className="mb-2">
            <strong>Fakultas Ilmu dan Teknologi Kebumian (FITB)</strong>
            <ul className="list-disc pl-6 ml-4 space-y-1 mt-1 text-sm">
              <li>Meteorologi (ME)</li>
              <li>Oseanografi (OS)</li>
              <li>Teknik Geodesi dan Geomatika (GD)</li>
              <li>Teknik Geologi (GL)</li>
            </ul>
          </li>
          <li className="mb-2">
            <strong>
              Fakultas Matematika dan Ilmu Pengetahuan Alam (FMIPA)
            </strong>
            <ul className="list-disc pl-6 ml-4 space-y-2 mt-1 text-sm">
              {" "}
              {/* Slightly more space for subgroups */}
              <li>
                <strong>(FMIPA-M)</strong>
                <ul className="list-disc pl-6 ml-4 space-y-1 mt-1 text-xs">
                  {" "}
                  {/* Nested deeper for majors */}
                  <li>Aktuaria (AK)</li>
                  <li>Matematika (MA)</li>
                </ul>
              </li>
              <li>
                <strong>(FMIPA-IPA)</strong>
                <ul className="list-disc pl-6 ml-4 space-y-1 mt-1 text-xs">
                  <li>Astronomi (AS)</li>
                  <li>Fisika (FI)</li>
                  <li>Kimia (KI)</li>
                </ul>
              </li>
            </ul>
          </li>
          <li className="mb-2">
            <strong>Fakultas Seni Rupa dan Desain (FSRD)</strong>
            <ul className="list-disc pl-6 ml-4 space-y-1 mt-1 text-sm">
              <li>Desain Interior (DI)</li>
              <li>Desain Komunikasi Visual (DKV)</li>
              <li>Desain Produk (DP)</li>
              <li>Kriya (KR)</li>
              <li>Seni Rupa (SR)</li>
            </ul>
          </li>
          <li className="mb-2">
            <strong>Fakultas Teknik Mesin dan Dirgantara (FTMD)</strong>
            <ul className="list-disc pl-6 ml-4 space-y-1 mt-1 text-sm">
              <li>Teknik Dirgantara (AE)</li>
              <li>Teknik Material (MT)</li>
              <li>Teknik Mesin (MS)</li>
            </ul>
          </li>
          <li className="mb-2">
            <strong>Fakultas Teknik Pertambangan dan Perminyakan (FTTM)</strong>
            <ul className="list-disc pl-6 ml-4 space-y-1 mt-1 text-sm">
              <li>Teknik Geofisika (TG)</li>
              <li>Teknik Metalurgi (MG)</li>
              <li>Teknik Perminyakan (TM)</li>
              <li>Teknik Pertambangan (TA)</li>
            </ul>
          </li>
          <li className="mb-2">
            <strong>Fakultas Teknik Sipil dan Lingkungan (FTSL)</strong>
            <ul className="list-disc pl-6 ml-4 space-y-2 mt-1 text-sm">
              <li>
                <strong>(FTSL-SI)</strong>
                <ul className="list-disc pl-6 ml-4 space-y-1 mt-1 text-xs">
                  <li>Teknik Kelautan (KL)</li>
                  <li>Teknik Sipil (SI)</li>
                  <li>Teknik dan Pengelolaan Sumber Daya Air (SA)</li>
                </ul>
              </li>
              <li>
                <strong>(FTSL-L)</strong>
                <ul className="list-disc pl-6 ml-4 space-y-1 mt-1 text-xs">
                  <li>Rekayasa Infrastruktur Lingkungan (IL)</li>
                  <li>Teknik Lingkungan (TL)</li>
                </ul>
              </li>
            </ul>
          </li>
          <li className="mb-2">
            <strong>Fakultas Teknologi Industri (FTI)</strong>
            <ul className="list-disc pl-6 ml-4 space-y-2 mt-1 text-sm">
              <li>
                <strong>(FTI-SP)</strong>
                <ul className="list-disc pl-6 ml-4 space-y-1 mt-1 text-xs">
                  <li>Teknik Kimia (TK)</li>
                  <li>Teknik Pangan (PG)</li>
                  <li>Teknik Bioenergi dan Kemurgi (TB)</li>
                  <li>Teknik Fisika (TF)</li>
                </ul>
              </li>
              <li>
                <strong>(FTI-RI)</strong>
                <ul className="list-disc pl-6 ml-4 space-y-1 mt-1 text-xs">
                  <li>Teknik Industri (TI)</li>
                  <li>Manajemen Rekayasa Industri (MR)</li>
                </ul>
              </li>
            </ul>
          </li>
          <li className="mb-2">
            <strong>
              Sekolah Arsitektur, Perencanaan dan Pengembangan Kebijakan (SAPPK)
            </strong>
            <ul className="list-disc pl-6 ml-4 space-y-1 mt-1 text-sm">
              <li>Arsitektur (AR)</li>
              <li>Perencanaan Wilayah dan Kota (PWK)</li>
            </ul>
          </li>
          <li className="mb-2">
            <strong>Sekolah Bisnis dan Manajemen (SBM)</strong>
            <ul className="list-disc pl-6 ml-4 space-y-1 mt-1 text-sm">
              <li>Kewirausahaan (MK)</li>
              <li>Manajemen (MB)</li>
            </ul>
          </li>
          <li className="mb-2">
            <strong>Sekolah Farmasi (SF)</strong>
            <ul className="list-disc pl-6 ml-4 space-y-1 mt-1 text-sm">
              <li>Farmasi Klinik dan Komunitas (FKK)</li>
              <li>Sains dan Teknologi Farmasi (FA)</li>
            </ul>
          </li>
          <li className="mb-2">
            <strong>Sekolah Ilmu dan Teknologi Hayati (SITH)</strong>
            <ul className="list-disc pl-6 ml-4 space-y-1 mt-1 text-sm">
              <li>Biologi (BI)</li>
              <li>Mikrobiologi (BM)</li>
              <li>Rekayasa Hayati (BE)</li>
              <li>Rekayasa Pertanian (BA)</li>
              <li>Rekayasa Kehutanan (BW)</li>
              <li>Teknologi Pascapanen (BP)</li>
            </ul>
          </li>
          <li className="mb-2">
            <strong>Sekolah Teknik Elektro dan Informatika (STEI)</strong>
            <ul className="list-disc pl-6 ml-4 space-y-2 mt-1 text-sm">
              <li>
                <strong>(STEI-R)</strong>
                <ul className="list-disc pl-6 ml-4 space-y-1 mt-1 text-xs">
                  <li>Teknik Telekomunikasi (ET)</li>
                  <li>Teknik Tenaga Listrik (EP)</li>
                  <li>Teknik Biomedis (EB)</li>
                  <li>Teknik Elektro (EL)</li>
                </ul>
              </li>
              <li>
                <strong>(STEI-K)</strong>
                <ul className="list-disc pl-6 ml-4 space-y-1 mt-1 text-xs">
                  <li>Informatika (IF)</li>
                  <li>Sistem dan Teknologi Informasi (II)</li>
                </ul>
              </li>
            </ul>
          </li>
        </ol>
        <Link
          href="https://itb.ac.id/fakultas-dan-sekolah"
          target="_blank"
          className="text-blue-400 underline hover:text-blue-300"
        >
          Untuk informasi lebih lanjut bisa klik di sini
        </Link>
      </div>
    </div>
  ),
  tab3: (
    <div className="flex flex-col h-60 md:h-50">
      <h2 className="mb-3 text-2xl font-bold">Multi Kampus ITB</h2>
      <ol className="list-decimal space-y-2 pl-6 ml-0">
        <li className="mb-2">ITB Kampus Ganesha</li>
        <li className="mb-2">ITB Kampus Jatinangor</li>
        <li className="mb-2">ITB Kampus Cirebon</li>
        <li className="mb-2">ITB Kampus Jakarta</li>
      </ol>
    </div>
  ),
} as Record<TabId, React.ReactElement>;

const Tabs = () => {
  const [activeTab, setActiveTab] = useState<TabId>("tab1");

  return (
    <div className="flex flex-col w-full bg-white rounded-2xl max-h-130 p-8 mx-4 shadow-xl h-full">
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
