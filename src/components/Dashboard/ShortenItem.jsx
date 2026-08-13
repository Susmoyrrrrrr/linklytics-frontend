import dayjs from "dayjs";
import React, { useEffect, useState } from "react";
import CopyToClipboard from "react-copy-to-clipboard";
import { FaExternalLinkAlt, FaRegCalendarAlt } from "react-icons/fa";
import { IoCopy } from "react-icons/io5";
import { LiaCheckSolid } from "react-icons/lia";
import { MdAnalytics, MdOutlineAdsClick } from "react-icons/md";
import api from "../api/api";
import { Link } from "react-router-dom";
import { useStoreContext } from "../../contextApi/ContextApi";
import Graph from "./Graph";
import { Hourglass } from "react-loader-spinner";
import ErrorPage from "../ErrorPage";

const ShortenItem = ({
  originalUrl,
  shortUrls,
  clickCount,
  createdDate,
}) => {
  const { token } = useStoreContext();

  const [isCopied, setIsCopied] = useState(false);
  const [analyticToggle, setAnalyticToggle] = useState(false);
  const [loader, setLoader] = useState(false);
  const [selectedUrl, setSelectedUrl] = useState("");
  const [analyticsData, setAnalyticsData] = useState([]);

  const subDomain = import.meta.env.VITE_REACT_FRONT_END_URL.replace(
    /^https?:\/\//,
    ""
  );

  const analyticsHandler = (urlCode) => {
    if (!analyticToggle) {
      setSelectedUrl(urlCode);
    }
    setAnalyticToggle(!analyticToggle);
  };

  const fetchMyShortUrl = async () => {
    setLoader(true);

    try {
      const { data } = await api.get(
        `/api/urls/analytics/${selectedUrl}?startDate=2026-01-01T00:00:00&endDate=2027-12-31T23:59:59`,
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: "Bearer " + token,
          },
        }
      );

      setAnalyticsData(data);
      setSelectedUrl("");
      console.log(data);
    } catch (error) {
      
       navigate("/error")
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    if (selectedUrl) {
      fetchMyShortUrl();
    }
  }, [selectedUrl]);

  return (
    <div className="bg-slate-100 shadow-lg border border-dotted border-slate-500 px-6 sm:py-1 py-3 rounded-md transition-all duration-100 my-4">
      <div className="flex sm:flex-row flex-col sm:justify-between w-full sm:gap-0 gap-5 py-5">
        <div className="flex items-center gap-2">
          <Link
            target="_blank"
            className="text-[17px] font-montserrat font-[600] text-blue-600 hover:underline"
            to={
              import.meta.env.VITE_REACT_FRONT_END_URL +
              "/s/" +
              `${shortUrls}`
            }
          >
            {subDomain + "/s/" + `${shortUrls}`}
          </Link>
          <FaExternalLinkAlt className="text-blue-600" />
        </div>

        <div className="flex items-center gap-1">
          <h3 className="text-slate-700 font-[400] text-[17px] truncate max-w-xs sm:max-w-md">
            {originalUrl}
          </h3>
        </div>

        <div className="flex items-center gap-8 pt-6 sm:pt-0">
          <div className="flex gap-1 items-center font-semibold text-green-800">
            <MdOutlineAdsClick className="text-[22px]" />
            <span className="text-[16px]">{clickCount}</span>
            <span className="text-[15px]">
              {clickCount === 0 || clickCount === 1 ? "Click" : "Clicks"}
            </span>
          </div>

          <div className="flex items-center gap-2 font-semibold text-lg text-slate-800">
            <FaRegCalendarAlt />
            <span className="text-[17px]">
              {dayjs(createdDate).format("MMM DD, YYYY")}
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-1 sm:justify-end items-center gap-4 py-2">
        <CopyToClipboard
          onCopy={() => {
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
          }}
          text={
            import.meta.env.VITE_REACT_FRONT_END_URL +
            "/s/" +
            `${shortUrls}`
          }
        >
          <div className="flex cursor-pointer gap-1 items-center bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 py-2 font-semibold shadow-md px-6 rounded-md text-white transition-all">
            <button className="cursor-pointer">
              {isCopied ? "Copied" : "Copy"}
            </button>
            {isCopied ? <LiaCheckSolid /> : <IoCopy />}
          </div>
        </CopyToClipboard>

        <div
          onClick={() => analyticsHandler(shortUrls)}
          className="flex cursor-pointer gap-1 items-center bg-rose-700 hover:bg-rose-800 py-2 font-semibold shadow-md px-6 rounded-md text-white transition-all"
        >
          <button className="cursor-pointer">Analytics</button>
          <MdAnalytics />
        </div>
      </div>

      <div
        className={`${
          analyticToggle ? "flex" : "hidden"
        } max-h-96 sm:mt-0 mt-5 min-h-96 relative border-t-2 w-full overflow-hidden`}
      >
        {loader ? (
          <div className="min-h-[400px] flex justify-center items-center w-full">
          <Hourglass
           visible={true}
        height="80"
        width="80"
        ariaLabel="hourglass-loading"
        colors={["#306cce", "#72a1ed"]}
          />
          <p className="text-slate-700">Please wait</p>
          </div>
        ) : (
          <>
            {analyticsData.length === 0 && (
              <div className="absolute flex flex-col justify-center sm:items-center items-end w-full left-0 top-0 bottom-0 right-0 m-auto">
                <h1 className="text-slate-800 font-serif sm:text-2xl text-[15px] font-bold">
                  No Data For This Time Period
                </h1>
                <h3 className="sm:w-96 w-[90%] text-center sm:text-lg text-[12px] text-slate-600">
                  Share your short link to view where your engagements are
                  coming from
                </h3>
              </div>
            )}
            <Graph graphData={analyticsData} />
          </>
        )}
      </div>
    </div>
  );
};

export default ShortenItem;