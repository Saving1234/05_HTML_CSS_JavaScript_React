import { QueryClient } from "@tanstack/react-query";
import { isNotFound } from "../utils/error";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5분 동안은 캐시만 사용 (재요청 없음)
      retry: (failureCount, error) => !isNotFound(error) && failureCount < 2, // 404는 재시도하지 않음
    },
  },
});

export default queryClient;
