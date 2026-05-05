import React, { useRef, useState, useEffect } from "react";

import ExploreHero from "../components/explore-sections/ExploreHero";
import MarketStats from "../components/explore-sections/MarketStats";
import CryptoPrices from "../components/explore-sections/CryptoPrices";
import ExploreCTA from "../components/explore-sections/ExploreCTA";
import ExploreSidebar from "../components/explore-sections/ExploreSidebar";
import TopMovers from "../components/explore-sections/TopMovers";
import NewOnCoinbase from "../components/explore-sections/NewOnCoinbase";

import totalMarketCapChart from "../assets/images/total-market-cap.png";
import tradeVolumeChart from "../assets/images/trade-volume.png";
import buySellRatioChart from "../assets/images/buy-sell-ratio.png";
import btcDominanceChart from "../assets/images/btc-dominance.png";

import chart1 from "../assets/images/chart-1.png";
import chart2 from "../assets/images/chart-2.png";
import chart3 from "../assets/images/chart-3.png";
import chart4 from "../assets/images/chart-4.png";
import chart5 from "../assets/images/chart-5.png";
import chart6 from "../assets/images/chart-6.png";
import chart7 from "../assets/images/chart-7.png";
import chart8 from "../assets/images/chart-8.png";

import API_URL from "../api";

const assetCharts = [chart1, chart2, chart3, chart4, chart5, chart6, chart7, chart8];

function Explore() {
  const topMoversRef = useRef(null);
  const newOnCoinbaseRef = useRef(null);
  const [coins, setCoins] = useState([]);
  const [topMovers, setTopMovers] = useState([]);
  const [newOnCoinbase, setNewOnCoinbase] = useState([]);
  const [loadingCoins, setLoadingCoins] = useState(true);

  const scroll = (ref, direction) => {
    if (ref.current) {
      ref.current.scrollBy({ left: direction === "left" ? -200 : 200, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [allRes, gainersRes, newRes] = await Promise.all([
          fetch(`${API_URL}/crypto`),
          fetch(`${API_URL}/crypto/gainers`),
          fetch(`${API_URL}/crypto/new`),
        ]);

        const allData = await allRes.json();
        const gainersData = await gainersRes.json();
        const newData = await newRes.json();

        if (allData.data) {
          setCoins(allData.data.map((c) => ({
            name: c.name,
            symbol: c.symbol,
            price: `$${Number(c.price).toLocaleString()}`,
            change: c.change24h >= 0 ? `↗ ${c.change24h}%` : `↘ ${Math.abs(c.change24h)}%`,
            changeColor: c.change24h >= 0 ? "text-[#098551]" : "text-[#ea3943]",
            cap: "N/A",
            volume: "N/A",
            logo: c.image,
          })));
        }

        if (gainersData.data) {
          setTopMovers(gainersData.data.slice(0, 6).map((c) => ({
            symbol: c.symbol,
            change: `↗ ${c.change24h}%`,
            price: `$${Number(c.price).toLocaleString()}`,
            changeColor: "text-[#098551]",
            logoBg: "bg-[#f1f3f5]",
            logo: c.image,
          })));
        }

        if (newData.data) {
          setNewOnCoinbase(newData.data.slice(0, 6).map((c) => ({
            symbol: c.symbol,
            name: c.name,
            added: `Added ${new Date(c.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}`,
            logoBg: "bg-[#f1f3f5]",
            logo: c.image,
          })));
        }
      } catch (err) {
        console.error("Failed to fetch crypto data:", err);
      } finally {
        setLoadingCoins(false);
      }
    };

    fetchData();
  }, []);

  const statsCards = [
    { title: "Total market cap", value: "GHS 23.97T", change: "↘ 1.35%", changeColor: "text-[#ea3943]", chart: totalMarketCapChart },
    { title: "Trade volume", value: "GHS 1.27T", change: "↗ 18.33%", changeColor: "text-[#098551]", chart: tradeVolumeChart },
    { title: "Buy-sell ratio", value: "GHS 0.76", change: "↘ 1.76%", changeColor: "text-[#ea3943]", chart: buySellRatioChart },
    { title: "BTC dominance", value: "60.03%", change: "↘ 0.06%", changeColor: "text-[#ea3943]", chart: btcDominanceChart },
  ];

  return (
    <div className="bg-white">
      <section className="w-full">
        <div className="grid min-h-screen grid-cols-1 xl:grid-cols-[minmax(0,1fr)_430px]">
          <div className="flex min-w-0 flex-col border-r border-[#e5e7eb]">
            <ExploreHero />
            <div className="border-t border-[#e5e7eb]" />
            <MarketStats statsCards={statsCards} />
            <div className="border-t border-[#e5e7eb]" />
            {loadingCoins ? (
              <div className="flex items-center justify-center py-20 text-[#6b7280]">Loading crypto data...</div>
            ) : (
              <CryptoPrices coins={coins} assetCharts={assetCharts} />
            )}
            <ExploreCTA />
          </div>

          <ExploreSidebar>
            <TopMovers topMovers={topMovers} scrollRef={topMoversRef} onScroll={scroll} />
            <div className="border-t border-[#e5e7eb]" />
            <NewOnCoinbase newOnCoinbase={newOnCoinbase} scrollRef={newOnCoinbaseRef} onScroll={scroll} />
          </ExploreSidebar>
        </div>
      </section>
    </div>
  );
}

export default Explore;