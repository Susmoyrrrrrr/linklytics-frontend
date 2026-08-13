import { useQuery } from "@tanstack/react-query";
import api from "../components/api/api";

export const useFetchMyShortUrls = (token) => {
  return useQuery({
    queryKey: ["my-shortenurls"],

    queryFn: async () => {
      return await api.get("/api/urls/myurls", {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: "Bearer " + token,
        },
      });
    },

    select: (data) => {
      const sortedData = data.data.sort(
        (a, b) => new Date(b.createdDate) - new Date(a.createdDate)
      );

      return sortedData;
    },

    staleTime: 5000,
  });
};

export const useFetchTotalClicks = (token) => {
  return useQuery({
    queryKey: ["url-totalclick"],

    queryFn: async () => {
      return await api.get(
        "/api/urls/totalClicks?startDate=2026-01-01&endDate=2027-12-31",
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: "Bearer " + token,
          },
        }
      );
    },

    select: (data) => {
      const convertToArray = Object.keys(data.data).map((key) => ({
        clickDate: key,
        count: data.data[key],
      }));

      return convertToArray;
    },

    staleTime: 5000,
  });
};