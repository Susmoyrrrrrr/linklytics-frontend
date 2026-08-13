import React, { useState } from "react";
import Graph from "./Graph";
import { useStoreContext } from "../../contextApi/ContextApi";
import {
  useFetchMyShortUrls,
  useFetchTotalClicks,
} from "../../hooks/useQuery";
import ShortenPopUp from "./ShortenPopUp";
import { FaLink } from "react-icons/fa";
import ShortenUrlList from "./ShortenUrlList";
import { useNavigate } from "react-router-dom";
import Loader from "../Loader";
import ErrorPage from "../ErrorPage";

const DashboardLayout = () => {
  const { token } = useStoreContext();
  const navigate = useNavigate();
  const [shortenPopUp, setShortenPopUp] = useState(false);

  const {
    isLoading,
    data: myShortenUrls = [],
    refetch,
    isError,
  } = useFetchMyShortUrls(token);

  const {
    isLoading: loader,
    data: totalClicks = [],
    isError: totalClickError,
  } = useFetchTotalClicks(token);


  
  if (isError || totalClickError) {
    navigate("/error");
    return null;
  }
  


  return (
    <div className="lg:px-14 sm:px-8 px-4 min-h-[calc(100vh-64px)]">

      {loader ? (
        <Loader/>
      ) : (
        <div>

          {totalClicks.length === 0 ? (
            <div className="flex justify-center py-10">
              <h3 className="sm:w-96 w-[90%] sm:ml-0 pl-6 text-center sm:text-lg text-sm text-slate-600">
                Share your short link to view where your engagements are
                coming from
              </h3>
            </div>
          ) : null}


          <Graph graphData={totalClicks} />

        </div>
      )}



      <div className="py-5 sm:text-end text-center">
        <button
          className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-5 py-2.5 rounded-md text-white font-medium shadow-md transition-all cursor-pointer"
          onClick={() => setShortenPopUp(true)}
        >
          Create a New Short URL
        </button>
      </div>



      <div>
        {!isLoading && myShortenUrls.length === 0 ? (

          <div className="flex justify-center pt-16">
            <div className="flex gap-2 items-center justify-center py-6 sm:px-8 px-5 rounded-md shadow-lg bg-gray-50">

              <h1 className="text-slate-800 font-montserrat sm:text-[18px] text-[14px] font-semibold mb-1">
                You haven't created any short link yet
              </h1>

              <FaLink className="text-blue-500 sm:text-xl text-sm" />

            </div>
          </div>

        ) : (

          <ShortenUrlList data={myShortenUrls} />

        )}
      </div>



      <ShortenPopUp
        refetch={refetch}
        open={shortenPopUp}
        setOpen={setShortenPopUp}
      />


    </div>
  );
};

export default DashboardLayout;
