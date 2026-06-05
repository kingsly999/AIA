"use client";
import { axiosPublic } from "@/app/api/constant";
import { useEffect, useState } from "react";

export default function MarketResearchDataView({
  execId,
  curStatus,
  subStatus,
  isOpen,
}) {
  const [marketResearchData, setMarketResearchData] = useState(null);
  const [showMarketData, setShowMarketData] = useState(false);
  const [loadingMarketData, setLoadingMarketData] = useState(false);

  const fetchMarketResearchData = async () => {
    if (!execId) return;

    setLoadingMarketData(true);
    try {
      const token = localStorage.getItem("token");
      const res = await axiosPublic.get(
        `project/market-research?execid=${execId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`, // attach token
          },
        }
      );
      if (res.data && res.data.success) {
        setMarketResearchData(res.data.data);
        setShowMarketData(true);
      }
    } catch (error) {
      console.error("Error fetching market research data:", error);
    } finally {
      setLoadingMarketData(false);
    }
  };
  useEffect(() => {
    fetchMarketResearchData();
  }, [execId]);

  const handleProceed = async () => {
    const body = {
      projectPhase: true,
      execid: execId,
    };
    await axiosPublic.post("project/start-project", body);
  };

  if (!marketResearchData) return null;

  return (
    <div className={`space-y-4 ${!isOpen && "w-full max-w-"} `}>
      {/* Header */}
      <div className="flex items-center justify-between bg-gradient-to-r from-teal-600 to-emerald-600 text-white p-4 rounded-xl shadow-lg">
        <div>
          <h2 className="text-xl font-bold">
            {marketResearchData.campaign_name || "Campaign"}
          </h2>
          <p className="text-blue-100 text-sm">
            {marketResearchData.product_name}
          </p>
        </div>
        <div className="px-3 py-2 bg-white backdrop-blur-sm text-emerald-700 rounded-lg hover:bg-white transition-all duration-200 text-sm font-medium">
          {marketResearchData.org_name}
        </div>
      </div>

      {marketResearchData.summary_data?.summary_html && (
        <div className="whitespace-pre-wrap text-xs text-gray-700 border border-purple-200 rounded-xl shadow-sm p-3">
          <h3 className="text-emerald-800 font-medium mb-2 flex items-center text-sm">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-2"></span>
            Campaign Summary
          </h3>
          {marketResearchData.summary_data.summary_html
            .split(/(\*\*.*?\*\*)/)
            .map((part, index) => {
              if (part.startsWith("**") && part.endsWith("**")) {
                return (
                  <span key={index} className="font-semibold">
                    {part.slice(2, -2)}
                  </span>
                );
              }
              return part;
            })}
        </div>
      )}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[repeat(auto-fit,_minmax(150px,_1fr))] gap-4">
        {/* Campaign Overview */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white p-4 rounded-xl border h-full border-emerald-200 shadow-sm">
            <h3 className="text-emerald-800 font-semibold mb-3 flex items-center">
              <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></span>
              Campaign Info
            </h3>
            <div className="space-y-6 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Status</span>
                <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium">
                  {marketResearchData.status}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Leads Target</span>
                <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium">
                  {marketResearchData.no_of_leads}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Seasonal</span>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    marketResearchData.seasonal_campaign
                      ? "bg-blue-100 text-blue-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {marketResearchData.seasonal_campaign ? "Yes" : "No"}
                </span>
              </div>
            </div>
          </div>

          {/* Configuration Settings */}
        </div>
        {marketResearchData.to_target &&
        marketResearchData.target_organizations?.length > 0 ? (
          <div className="bg-gradient-to-br lg:col-span-1 from-emerald-50 h-full to-teal-50 p-4 rounded-xl border border-emerald-200 shadow-sm">
            <h3 className="text-cyan-800 font-semibold mb-3 flex items-center">
              Target Organizations (
              {marketResearchData.target_organizations.length})
            </h3>
            <div className="flex flex-col gap-2">
              {marketResearchData.target_organizations.map((org, index) => (
                <div
                  key={index}
                  className="flex items-center bg-white p-2 rounded-lg border border-cyan-200 shadow-sm"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center text-white text-xs font-bold mr-2">
                    {org?.name?.charAt(0)?.toUpperCase()}
                  </div>
                  <span className="text-cyan-800 font-medium text-sm">
                    {org.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : null}
        <div className="bg-white p-4 rounded-xl border border-emerald-200 shadow-sm h-full">
          <h3 className="text-emerald-800 font-semibold mb-3 flex items-center">
            <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></span>
            Automation Settings
          </h3>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {[
              {
                label: "Market Research",
                value: marketResearchData.market_research,
              },
              { label: "Lead Gen", value: marketResearchData.lead_gen },
              { label: "Content", value: marketResearchData.content },
              { label: "Outreach", value: marketResearchData.outreach },
              {
                label: "Strategy",
                value: marketResearchData.campaign_strategy,
              },
              { label: "Tracking", value: marketResearchData.tracking },
            ].map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center p-2 bg-white/60 rounded-lg"
              >
                <span className="text-gray-600">{item.label}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    item.value === "auto"
                      ? "bg-green-100 text-green-700"
                      : "bg-emerald-100 text-emerald-700"
                  }`}
                >
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Target Campaign Data */}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[repeat(auto-fit,_minmax(150px,_1fr))]  gap-5 ">
        <div className="lg:col-span-2 space-y-4">
          {/* Business & Targeting Info */}
          <div className="bg-white p-4 rounded-xl border h-full border-emerald-200 shadow-sm">
            <h3 className="text-emerald-800 font-semibold mb-3 flex items-center">
              <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></span>
              Target Profile
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 space-y-2 text-sm">
              <div>
                <span className="text-gray-600 block text-xs mb-1">
                  Business Type
                </span>
                <div className="flex flex-wrap gap-1">
                  {marketResearchData.campaign_data?.business_type?.map(
                    (type, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-md text-xs font-medium"
                      >
                        {type.toUpperCase()}
                      </span>
                    )
                  )}
                </div>
              </div>
              <div>
                <span className="text-gray-600 block text-xs mb-1">
                  Segment
                </span>
                <div className="flex flex-wrap gap-1">
                  {marketResearchData.campaign_data?.target_segment?.map(
                    (segment, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-md text-xs font-medium"
                      >
                        {segment}
                      </span>
                    )
                  )}
                </div>
              </div>
              <div>
                <span className="text-gray-600 block text-xs mb-1">
                  Sub-Segment
                </span>
                <div className="flex flex-wrap gap-1">
                  {marketResearchData.campaign_data?.target_sub_segment?.map(
                    (subSegment, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-md text-xs font-medium"
                      >
                        {subSegment}
                      </span>
                    )
                  )}
                </div>
              </div>
              <div>
                <span className="text-gray-600 block text-xs mb-1">
                  Industries
                </span>
                <div className="flex flex-wrap gap-1">
                  {marketResearchData.campaign_data?.target_industries?.map(
                    (industry, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-md text-xs font-medium"
                      >
                        {industry.name ? industry.name : industry}
                      </span>
                    )
                  )}
                </div>
              </div>
              <div>
                <span className="text-gray-600 block text-xs mb-1">
                  Locations
                </span>
                <div className="flex flex-wrap gap-1">
                  {marketResearchData.campaign_data?.target_location?.map(
                    (location, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-md text-xs font-medium"
                      >
                        {location}
                      </span>
                    )
                  )}
                </div>
              </div>
              <div>
                <span className="text-gray-600 block text-xs mb-1">
                  Campaign Offers
                </span>
                <div className="text-emerald-700 font-medium">
                  {marketResearchData.campaign_data?.campaign_offers?.trim() ||
                    "No offers"}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-emerald-200 shadow-sm">
          <h3 className="text-emerald-800 font-semibold mb-3 flex items-center">
            <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></span>
            Contact Methods
          </h3>
          <div className="flex flex-col gap-5">
            <div
              className={`flex-1 p-2 rounded-lg text-center text-xs font-medium ${
                marketResearchData.is_email
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              📧 Email {marketResearchData.is_email ? "✓" : "✗"}
            </div>
            <div
              className={`flex-1 p-2 rounded-lg text-center text-xs font-medium ${
                marketResearchData.is_phone
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              📞 Phone {marketResearchData.is_phone ? "✓" : "✗"}
            </div>
            <div
              className={`flex-1 p-2 rounded-lg text-center text-xs font-medium ${
                marketResearchData.use_org_leads
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              📂 Using External Leads{" "}
              {marketResearchData.use_org_leads ? "✓" : "✗"}
            </div>
          </div>
        </div>
      </div>
      {/* Additional Information */}
      {marketResearchData.additional_info &&
        marketResearchData.additional_info.trim() && (
          <div className="bg-gradient-to-br from-yellow-50 to-amber-50 p-4 rounded-xl border border-yellow-200 shadow-sm">
            <h3 className="text-yellow-800 font-semibold mb-2 flex items-center">
              <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
              Additional Notes
            </h3>
            <p className="text-sm text-yellow-700 leading-relaxed">
              {marketResearchData.additional_info}
            </p>
          </div>
        )}

      {/* <div className="flex justify-center mt-6">
          <button className="bg-blue-600 px-2 py-1 rounded-lg text-white" onClick={handleProceed}>Proceed</button>
        </div> */}
    </div>
  );
}
