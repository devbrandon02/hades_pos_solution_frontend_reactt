import { useState, useCallback } from "react";
import { AxiosRequestConfig } from "axios";
import axiosClient from "@/api/axios/axios-client";

export const useAxios = <T = any>() => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const request = useCallback(
    async (config: AxiosRequestConfig) => {
      setLoading(true);
      setError(null);
      try {
        const response = await axiosClient.request<T>(config);
        setLoading(false);
        return response.data;
      } catch (err: any) {
        setLoading(false);
        setError(err.response?.data?.error || err.message || "Unknown error");
        throw err;
      }
    },
    []
  );

  return { request, loading, error };
};
