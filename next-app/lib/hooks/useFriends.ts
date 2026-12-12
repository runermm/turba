"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { FriendList, FriendRequests, FriendState } from "@theta/api-client";
import { thetaApi, unwrapV1 } from "@/lib/api/theta";

/**
 * TURBA: FRIENDS (backend drizzle/0206). Friends are members of each other's
 * profile wall, so a change here reaches the wall, the home feed and the
 * profile's group document too: all are read again after a change.
 */

const KEY = ["v1", "friends"] as const;

export function useFriendship(userId: number, { enabled = true }: { enabled?: boolean } = {}) {
  return useQuery({
    queryKey: [...KEY, "state", userId],
    queryFn: async () =>
      unwrapV1<{ state: FriendState }>(
        await thetaApi.http.GET("/users/{id}/friendship", { params: { path: { id: userId } } }),
      ).data.state,
    enabled,
  });
}

export function useFriends(userId: number, { enabled = true }: { enabled?: boolean } = {}) {
  return useQuery({
    queryKey: [...KEY, "list", userId],
    queryFn: async () =>
      unwrapV1<FriendList>(await thetaApi.http.GET("/users/{id}/friends", { params: { path: { id: userId } } })).data,
    enabled,
  });
}

export function useFriendRequests({ enabled = true }: { enabled?: boolean } = {}) {
  return useQuery({
    queryKey: [...KEY, "requests"],
    queryFn: async () => unwrapV1<FriendRequests>(await thetaApi.http.GET("/me/friend-requests", {})).data.people,
    enabled,
    staleTime: 60 * 1000,
  });
}

/** `true` asks or accepts; `false` cancels, declines or unfriends. */
export function useSetFriend(userId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (befriend: boolean) => {
      const params = { params: { path: { id: userId } } };
      if (befriend) {
        unwrapV1<{ state: FriendState }>(await thetaApi.http.PUT("/users/{id}/friend", params));
      } else {
        unwrapV1<null>(await thetaApi.http.DELETE("/users/{id}/friend", params));
      }
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: KEY });
      void queryClient.invalidateQueries({ queryKey: ["v1", "home-feed"] });
      void queryClient.invalidateQueries({ queryKey: ["v1", "group"] });
      void queryClient.invalidateQueries({ queryKey: ["v1", "group-posts"] });
    },
  });
}
