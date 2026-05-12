// composables/useSocket.ts
import { io, Socket } from "socket.io-client";
import { useUrlStore } from "./url";
const urlStore = useUrlStore();

let socket: Socket | null = null;

export const useSocket = () => {
  const connect = () => {
    if (socket?.connected) return; // allaqachon ulangan bo'lsa qayta ulanmaydi

    const token = useCookie("financeToken").value;

    socket = io(urlStore.url_socket, {
      transports: ["websocket"],
      autoConnect: true,
      auth: { token },
    });
  };

  const disconnect = () => {
    socket?.disconnect();
    socket = null;
  };

  const on = (event: string, callback: (...args: any[]) => void) => {
    socket?.on(event, callback);
  };

  const emit = (event: string, data?: any) => {
    socket?.emit(event, data);
  };

  const off = (event: string) => {
    socket?.off(event);
  };

  return { connect, disconnect, on, emit, off, socket };
};
