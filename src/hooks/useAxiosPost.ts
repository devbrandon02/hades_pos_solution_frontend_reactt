import { useState, useCallback } from "react";
import { AxiosRequestConfig } from "axios";
import { axiosAuth } from "@/api/axios/axios-client";

export const useAxiosPost = <T = any, R = any>() => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const post = useCallback(
    async (url: string, data?: T, config?: AxiosRequestConfig) => {
      setLoading(true);
      setError(null);
      try {
        const response = await axiosAuth.post<R>(url, data, config);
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

  return { post, loading, error };
};
